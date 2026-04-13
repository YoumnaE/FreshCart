import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoriesService } from '../../core/services/categories.service';
import { Subcategory } from '../../core/models/subcategory.interface';

@Component({
  selector: 'app-subcategory',
  imports: [],
  templateUrl: './subcategory.component.html',
  styleUrl: './subcategory.component.css',
})
export class SubcategoryComponent implements OnInit{
  private readonly activatedRoute= inject(ActivatedRoute);
  private readonly categoriesService= inject(CategoriesService);
  subcategoriesList=signal<Subcategory[]>([]);

  ngOnInit(): void {
      this.activatedRoute.paramMap.subscribe((params)=>{
        this.getSubcategories(params.get('id')!);
      })
  }

  getSubcategories(id:string):void{
    this.categoriesService.getAllSubcategories(id).subscribe({
      next:(res)=>{
        this.subcategoriesList.set(res.data)
      }
    })
  }
}
