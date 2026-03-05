import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Products, Product } from '../../../core/products/products';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products-list.html',
  styleUrl: './products-list.scss',
})
export class ProductsList implements OnInit {
  private readonly productsService = inject(Products);

  products: Product[] = [];
  editing: Product | null = null;
  form: Product = this.emptyProduct();
  loading = false;

  ngOnInit(): void {
    this.load();
  }

  emptyProduct(): Product {
    return {
      name: '',
      category: '',
      brand: '',
      price: 0,
      stock: 0,
      primaryColor: '',
      secondaryColor: '',
    };
  }

  load() {
    this.loading = true;

    this.productsService.getAll().subscribe({
      next: (items) => {
        console.log('Loaded products from API:', items);
        this.products = items;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load products', err);
        this.loading = false;
      },
    });
  }

  edit(product: Product) {
    this.editing = { ...product };
    this.form = { ...product };
  }

  resetForm() {
    this.editing = null;
    this.form = this.emptyProduct();
  }

  save() {
    if (this.editing && this.editing.id != null) {
      this.productsService.update(this.editing.id, this.form).subscribe((updated) => {
        this.products = this.products.map((p) =>
          p.id === this.editing?.id ? { ...p, ...updated } : p,
        );
        this.resetForm();
      });
    } else {
      this.productsService.create(this.form).subscribe((created) => {
        this.products = [...this.products, created];
        this.resetForm();
      });
    }
  }

  remove(product: Product) {
    if (!product.id) return;
    if (!confirm(`Delete product "${product.name}"?`)) return;

    this.productsService.delete(product.id).subscribe(() => {
      this.products = this.products.filter((p) => p.id !== product.id);
    });
  }
}
