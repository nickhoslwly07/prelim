import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Orders, OrderHistoryItem } from '../../../core/orders/orders';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './order-history.html',
  styleUrl: './order-history.scss',
})
export class OrderHistory implements OnInit {
  private readonly orders = inject(Orders);

  history: OrderHistoryItem[] = [];

  ngOnInit(): void {
    this.load();
  }

  get grandTotal(): number {
    return this.history.reduce((sum, h) => sum + h.quantity * h.unitPrice, 0);
  }

  load() {
    this.orders.getHistory().subscribe((items) => (this.history = items));
  }

  remove(item: OrderHistoryItem) {
    if (!item.id) return;
    if (!confirm(`Remove history item "${item.productName}"?`)) return;
    this.orders.removeHistory(item.id).subscribe(() => this.load());
  }
}
