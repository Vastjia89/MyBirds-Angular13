import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  templateUrl: './product-details.component.html',
})
export class ProductDetailsComponent implements OnInit {
  product!: Product;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsService,
    private cart: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productsService.getProductById(id).subscribe({
      next: (p) => {
        this.product = p;
        this.loading = false;
      },
      error: () => {
        this.error = 'Prodotto non trovato';
        this.loading = false;
      },
    });
  }

  addToCart() {
    this.cart.add(this.product);
  }
}
