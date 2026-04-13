import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CartService } from '../../core/services/cart.service';
import { Cart } from './models/cart.interface';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit{
  private readonly cartService = inject(CartService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);

  cartDetails = signal<Cart>({}as Cart);

  ngOnInit(): void {
      if(isPlatformBrowser(this.pLATFORM_ID)){
        this.getCartData();
      }
  }

  getCartData():void{
    this.cartService.getLoggedUserCart().subscribe({
      next:(res)=>{
        this.cartDetails.set(res.data)
      }
    })
  }

  removeFromCart(id:string):void{

    this.cartService.removeCartItem(id).subscribe({
      next:(res)=>{
        this.cartService.cartCount.set(res.numOfCartItems);
        this.cartDetails.set(res.data)
      }
    })
  }

  update(id:string, count:number):void{
    this.cartService.updateCartCount(id,count).subscribe({
      next:(res)=>{
        this.cartDetails.set(res.data)
      }
    })
  }

  clearItems():void{
    this.cartService.clearCart().subscribe({
      next:(res)=>{
        this.cartDetails.set(res.data);
        this.cartService.cartCount.set(res.numOfCartItems);
      }
    })
  }
}
