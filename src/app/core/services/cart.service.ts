import { Injectable } from '@angular/core';
import { Product } from '../../models/product.model';

export interface CartItem {
  product: Product;
  qty: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private items: CartItem[] = [];

  getItems(): CartItem[] {
    return this.items;
  }

  getTotalQty(): number {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  }

  getTotalPrice(): number {
    return this.items.reduce(
      (sum, i) => sum + i.qty * i.product.price,
      0
    );
  }

  add(product: Product) {
    const found = this.items.find(i => i.product.id === product.id);
    if (found) found.qty++;
    else this.items.push({ product, qty: 1 });
  }

  remove(productId: number) {
    this.items = this.items.filter(i => i.product.id !== productId);
  }

  changeQty(productId: number, qty: number) {
    if (qty <= 0) return this.remove(productId);
    const item = this.items.find(i => i.product.id === productId);
    if (item) item.qty = qty;
  }

  clear() {
    this.items = [];
  }
}
