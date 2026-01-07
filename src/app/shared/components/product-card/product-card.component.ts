import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent {
  @Input() product!: Product;

  @Output() view = new EventEmitter<number>();
  @Output() add = new EventEmitter<Product>();

  onView() {
    this.view.emit(this.product.id);
  }

  onAdd() {
    this.add.emit(this.product);
  }
}
