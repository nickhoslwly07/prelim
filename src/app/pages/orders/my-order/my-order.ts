import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Orders, OrderItem, OrderHistoryItem } from '../../../core/orders/orders';
import { Products, Product } from '../../../core/products/products';

@Component({
  selector: 'app-my-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './my-order.html',
  styleUrl: './my-order.scss',
})
export class MyOrder implements OnInit {
  private readonly orders = inject(Orders);
  private readonly productsService = inject(Products);

  items: OrderItem[] = [];
  form: OrderItem = this.emptyItem();
  editing: OrderItem | null = null;
  products: Product[] = [];
  productFilter = '';

  ngOnInit(): void {
    this.load();
    this.loadProducts();
  }

  emptyItem(): OrderItem {
    return {
      productName: '',
      quantity: 1,
      unitPrice: 0,
      primaryColor: '',
      secondaryColor: '',
    };
  }

  get total(): number {
    return this.items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
  }

  get filteredProducts(): Product[] {
    const term = this.productFilter.trim().toLowerCase();
    let list = this.products;

    if (term) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.brand.toLowerCase().includes(term),
      );
    }

    return list.slice(0, 12);
  }

  loadProducts() {
    this.productsService.getAll().subscribe((items) => {
      this.products = items;
    });
  }

  load() {
    this.orders.getCurrent().subscribe((items) => {
      this.items = items;
    });
  }

  useProduct(p: Product) {
    this.form = {
      productName: p.name,
      quantity: this.form.quantity || 1,
      unitPrice: p.price,
      primaryColor: p.primaryColor,
      secondaryColor: p.secondaryColor,
    };
  }

  edit(item: OrderItem) {
    this.editing = { ...item };
    this.form = { ...item };
  }

  resetForm() {
    this.editing = null;
    this.form = this.emptyItem();
  }

  save() {
    if (this.editing && this.editing.id != null) {
      this.orders.updateCurrent(this.editing.id, this.form).subscribe((updated) => {
        this.items = this.items.map((i) =>
          i.id === this.editing?.id ? { ...i, ...updated } : i,
        );
        this.resetForm();
      });
    } else {
      this.orders.addToCurrent(this.form).subscribe((created) => {
        this.items = [...this.items, created];
        this.resetForm();
      });
    }
  }

  remove(item: OrderItem) {
    if (!item.id) return;
    if (!confirm(`Remove "${item.productName}" from current order?`)) return;

    this.orders.removeCurrent(item.id).subscribe(() => this.load());
  }

  checkout() {
    const now = new Date().toISOString();
    const historyItems: OrderHistoryItem[] = this.items.map((i) => ({
      ...i,
      id: undefined,
      orderedAt: now,
    }));

    if (!historyItems.length) {
      return;
    }

    // reduce stock for each ordered product
    this.items.forEach((i) => {
      const product = this.products.find((p) => p.name === i.productName);
      if (product && product.id != null) {
        const updatedStock = Math.max(0, product.stock - i.quantity);
        if (updatedStock !== product.stock) {
          const updatedProduct: Product = {
            ...product,
            stock: updatedStock,
          };
          this.productsService.update(product.id, updatedProduct).subscribe(() => {
            this.loadProducts();
          });
        }
      }
    });

    historyItems.forEach((h) => {
      this.orders.addToHistory(h).subscribe();
    });

    this.items.forEach((i) => {
      if (i.id != null) {
        this.orders.removeCurrent(i.id).subscribe();
      }
    });

    this.items = [];
    this.resetForm();
  }
}
