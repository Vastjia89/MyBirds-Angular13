import { Component } from '@angular/core';
import { CartService, CartItem } from '../../core/services/cart.service';

@Component({
  templateUrl: './cart.component.html',
})
export class CartComponent {
  constructor(private cart: CartService) {}

  get items(): CartItem[] {
    return this.cart.getItems();
  }

  get total(): number {
    return this.cart.getTotalPrice();
  }

  changeQty(id: number, value: string) {
    this.cart.changeQty(id, Number(value));
  }

  remove(id: number) {
    this.cart.remove(id);
  }

  clear() {
    this.cart.clear();
  }
}
