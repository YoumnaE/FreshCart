import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../core/services/products.service';
import { Brand } from '../../core/models/brand.interface';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-brands',
  imports: [RouterLink],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent implements OnInit{
  private readonly productsService = inject(ProductsService);
  brandsList= signal<Brand[]>([])

  ngOnInit(): void {
      this.getAllBrands();
  }

  getAllBrands():void{
    this.productsService.getBrands().subscribe({
      next:(res)=>{
        this.brandsList.set(res.data)
      }
    })
  }
}
