import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  query = '';

  constructor(
    private router: Router,
    private cart: CartService
  ) {}

  get totalQty(): number {
    return this.cart.getTotalQty();
  }

  goHome() {
    this.router.navigate(['/']);
  }

  goShop() {
    this.router.navigate(['/products']);
  }

  // menu “Allbirds-like”
  goWomen() {
    this.router.navigate(['/products'], { queryParams: { category: "women's clothing" } });
  }

  goMen() {
    this.router.navigate(['/products'], { queryParams: { category: "men's clothing" } });
  }

  goJewelery() {
    this.router.navigate(['/products'], { queryParams: { category: 'jewelery' } });
  }

  onSearchSubmit() {
    const q = (this.query || '').trim();
    if (!q) {
      this.router.navigate(['/products']);
      return;
    }
    this.router.navigate(['/products'], { queryParams: { q } });
  }

  goCart() {
    this.router.navigate(['/cart']);
  }
}
