import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../core/services/products.service';
import { Product } from '../../models/product.model';
import { Router } from '@angular/router';

@Component({
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  featured: Product[] = [];
  loading = false;
  error = '';

  constructor(
    private productsService: ProductsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loading = true;
    this.productsService.getAllProducts().subscribe({
      next: (ps) => {
        this.featured = ps.slice(0, 8);
        this.loading = false;
      },
      error: () => {
        this.error = 'Errore nel caricamento dei prodotti in evidenza';
        this.loading = false;
      },
    });
  }

  goToDetails(id: number) {
    this.router.navigate(['/product', id]);
  }

  addToCart(p: Product) {
    alert(`Aggiunto: ${p.title}`);
  }
}
