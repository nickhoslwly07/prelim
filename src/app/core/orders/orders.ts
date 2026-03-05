import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface OrderItem {
  id?: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  primaryColor: string;
  secondaryColor: string;
}

export interface OrderHistoryItem extends OrderItem {
  orderedAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class Orders {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000';

  // current "My Order" items (cart-like)
  getCurrent(): Observable<OrderItem[]> {
    return this.http.get<OrderItem[]>(`${this.baseUrl}/orders`);
  }

  addToCurrent(item: OrderItem): Observable<OrderItem> {
    return this.http.post<OrderItem>(`${this.baseUrl}/orders`, item);
  }

  updateCurrent(id: number, item: OrderItem): Observable<OrderItem> {
    return this.http.put<OrderItem>(`${this.baseUrl}/orders/${id}`, item);
  }

  removeCurrent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/orders/${id}`);
  }

  // history
  getHistory(): Observable<OrderHistoryItem[]> {
    return this.http.get<OrderHistoryItem[]>(`${this.baseUrl}/orderHistory`);
  }

  addToHistory(item: OrderHistoryItem): Observable<OrderHistoryItem> {
    return this.http.post<OrderHistoryItem>(`${this.baseUrl}/orderHistory`, item);
  }

  removeHistory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/orderHistory/${id}`);
  }
}
