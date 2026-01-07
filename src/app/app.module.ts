import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ProductsComponent } from './pages/products/products.component';
import { ProductDetailsComponent } from './pages/product-details/product-details.component';
import { CartComponent } from './pages/cart/cart.component';
import { HeaderComponent } from './shared/components/header/header.component';
import { ProductCardComponent } from './shared/components/product-card/product-card.component';
import { ProductGridComponent } from './shared/components/product-grid/product-grid.component';
import { FiltersSidebarComponent } from './shared/components/filters-sidebar/filters-sidebar.component';
import { HomeComponent } from './pages/home/home.component';
import { TopBarComponent } from './shared/components/top-bar/top-bar.component';
import { FooterComponent } from './shared/components/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductsComponent,
    ProductDetailsComponent,
    CartComponent,
    HeaderComponent,
    ProductCardComponent,
    ProductGridComponent,
    FiltersSidebarComponent,
    HomeComponent,
    TopBarComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
