import {Component, inject, OnInit} from '@angular/core';
import {ProductsService} from "../../services/products.service";
import {Product} from "../../interfaces/product.interface";
import {CurrencyPipe} from "@angular/common";
import {ScrollingModule} from "@angular/cdk/scrolling";

@Component({
  standalone: true,
  imports: [
    CurrencyPipe,
    ScrollingModule
  ],
  templateUrl: './scroll.component.html',
  styleUrl: './scroll.component.scss'
})
export class ScrollComponent implements OnInit {

  private productService = inject(ProductsService);

  ngOnInit(): void {
    this.productService.getProducts();
  }

  get products(): Product[] {
    return this.productService.computedProducts();
  }
}
