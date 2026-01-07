import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../models/product.model';
import { ProductFilters } from '../../shared/components/filters-sidebar/filters-sidebar.component';

@Component({
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
})
export class ProductsComponent implements OnInit {
  categories: string[] = [];

  products: Product[] = [];
  viewProducts: Product[] = [];

  filters: ProductFilters = {
    q: '',
    category: '',
    minPrice: null,
    maxPrice: null,
    minRating: null,
  };

  loading = false;
  error = '';

  constructor(
    private productsService: ProductsService,
    private cart: CartService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();

    this.route.queryParams.subscribe((params) => {
      const q = params['q'] || '';
      const category = params['category'] || '';

      this.filters = { ...this.filters, q, category };
      this.applyFilters();
    });
  }

  loadCategories() {
    this.productsService.getCategories().subscribe({
      next: (cs) => (this.categories = cs),
      error: () => (this.error = 'Errore nel caricamento categorie'),
    });
  }

  loadProducts() {
    this.loading = true;
    this.error = '';

    this.productsService.getAllProducts().subscribe({
      next: (ps) => {
        this.products = ps;
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = 'Errore nel caricamento prodotti';
        this.loading = false;
      },
    });
  }

  onFiltersChange(f: ProductFilters) {
    this.filters = f;
    this.applyFilters();
  }

  applyFilters() {
    const f = this.filters;
    const q = (f.q || '').trim().toLowerCase();

    this.viewProducts = this.products
      .filter((p) => !f.category || p.category === f.category)
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .filter((p) => f.minPrice == null || p.price >= f.minPrice)
      .filter((p) => f.maxPrice == null || p.price <= f.maxPrice)
      .filter((p) => f.minRating == null || (p.rating?.rate ?? 0) >= f.minRating);
  }

  goToDetails(id: number) {
    this.router.navigate(['/product', id]);
  }

  addToCart(p: Product) {
    this.cart.add(p);
  }
}
