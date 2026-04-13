import { Component, inject, signal } from '@angular/core';
import { CategoriesService } from '../../../../core/services/categories.service';
import { Category } from '../../../../core/models/category.interface';

@Component({
  selector: 'app-home-categories',
  imports: [],
  templateUrl: './home-categories.component.html',
  styleUrl: './home-categories.component.css',
})
export class HomeCategoriesComponent {
  private readonly categoriesServices=inject(CategoriesService)

  categoriesList=signal<Category[]>([])
  ngOnInit():void{
    this.getCategoriesData();
  }

  getCategoriesData():void{
    this.categoriesServices.getAllCategories().subscribe({
      next:(res)=>{
        this.categoriesList.set(res.data)
      }
    })
  }
}
