import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder } from '@angular/forms';

export interface ProductFilters {
  q: string;
  category: string;
  minPrice: number | null;
  maxPrice: number | null;
  minRating: number | null;
}

@Component({
  selector: 'app-filters-sidebar',
  templateUrl: './filters-sidebar.component.html',
  styleUrls: ['./filters-sidebar.component.scss'],
})
export class FiltersSidebarComponent {
  @Input() categories: string[] = [];
  @Output() filtersChange = new EventEmitter<ProductFilters>();

  form = this.fb.group({
    q: [''],
    category: [''],
    minPrice: [null as number | null],
    maxPrice: [null as number | null],
    minRating: [null as number | null],
  });

  constructor(private fb: FormBuilder) {}

  emit() {
    this.filtersChange.emit(this.form.value as ProductFilters);
  }

  reset() {
    this.form.reset({
      q: '',
      category: '',
      minPrice: null,
      maxPrice: null,
      minRating: null,
    });
    this.emit();
  }
}
