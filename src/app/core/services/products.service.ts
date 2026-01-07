import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly baseUrl = 'https://fakestoreapi.com';

  constructor(private http: HttpClient) {}

  getAllProducts() {
    return this.http.get<Product[]>(`${this.baseUrl}/products`);
  }

  getCategories() {
    return this.http.get<string[]>(`${this.baseUrl}/products/categories`);
  }

  getProductById(id: number) {
    return this.http.get<Product>(`${this.baseUrl}/products/${id}`);
  }
}
