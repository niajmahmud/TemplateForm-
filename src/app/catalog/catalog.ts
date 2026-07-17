import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IProduct } from './product.model';
import { NgClass } from '@angular/common';
import { ProductDetails } from "../product-details/product-details";
import { Cart } from '../cart';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'book-catalog',
  imports: [NgClass, ProductDetails],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog implements OnInit{
  products!: IProduct[]; 



 productFilter:string = ''; 
 cartItem: IProduct[]; 
 

constructor(private cdr: ChangeDetectorRef , private cartService: Cart, private http: HttpClient,
  private activatedRout: ActivatedRoute
){
 //this.cartService = new Cart(); 
  this.cartItem = this.cartService.getCartItem(); 
}



 carts: IProduct[] = []; 
  ngOnInit(): void {
    this.activatedRout.queryParamMap.subscribe(paramMap => {
      this.productFilter = paramMap.get('filter') ?? ''; 
  })
   this.getProducts(); 
    this.getFilteredProducts(); 
  
    }
   
    getProducts(){
         this.cartService.getProducts().subscribe(res => {
          this.products = res; 
          this.cdr.detectChanges(); 
         })
    }


      getFilteredProducts ():IProduct[] {
      return this.productFilter === ''? this.products :
      this.products.filter(item => item.category == this.productFilter)
      
    }

    addToCart(product: IProduct){
      this.carts.push(product); 
      console.log(this.carts); 
    }

    
}
