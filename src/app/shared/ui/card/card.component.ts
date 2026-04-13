import { Component, inject, input } from '@angular/core';
import { Product } from '../../../core/models/product.interface';
import { RouterLink } from "@angular/router";
import { CartService } from '../../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  product= input.required<Product>();

  addToCart(id:string):void{
    if(localStorage.getItem('freshToken')){
      this.cartService.addProductToCart(id).subscribe({
    next:(res)=>{
      this.toastrService.success(res.message, "FreshCart", {progressBar:true, closeButton:true});
      this.cartService.cartCount.set(res.numOfCartItems);
    }})
    }else{
      this.toastrService.warning("Login First", "FreshCart", {progressBar:true, closeButton:true})
    }
  }
}
