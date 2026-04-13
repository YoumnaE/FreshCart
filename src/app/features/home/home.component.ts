import { Component } from '@angular/core';
import { HomeSliderComponent } from './components/home-slider/home-slider.component';
import { HomeCategoriesComponent } from "./components/home-categories/home-categories.component";
import { ProductComponent } from "./components/product/product.component";

@Component({
  selector: 'app-home',
  imports: [HomeSliderComponent, HomeCategoriesComponent, ProductComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
