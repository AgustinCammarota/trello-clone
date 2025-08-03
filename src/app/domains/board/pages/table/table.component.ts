import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import {CdkTableModule} from "@angular/cdk/table";
import {NavbarComponent} from "../../components/navbar/navbar.component";
import {ProductsService} from "../../services/products.service";
import {Product} from "../../interfaces/product.interface";
import {CurrencyPipe} from "@angular/common";
import {debounceTime, pluck, Subscription} from "rxjs";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";

@Component({
  standalone: true,
  imports: [
    CdkTableModule,
    NavbarComponent,
    CurrencyPipe,
    ReactiveFormsModule
  ],
  templateUrl: './table.component.html',
  styles: ``
})
export class TableComponent implements OnInit, OnDestroy {

  productsResult: Product[] = [];
  totalPriceResult: number = 0;
  searchForm!: FormGroup;
  columns: string[] = ['id', 'title', 'price'];

  private productService: ProductsService = inject(ProductsService);
  private formBuilder: FormBuilder = inject(FormBuilder);

  private productSubscription!: Subscription;
  private totalPriceSubscription!: Subscription;
  private searchFormSubscription!: Subscription;


  ngOnInit(): void {
    this.searchForm = this.formBuilder.group({
      search: ['', [Validators.maxLength(100), Validators.minLength(3)]]
    });

    this.searchFormSubscription = this.searchForm.valueChanges
        .pipe(
            debounceTime(1000),
            pluck<string>('search')
        )
        .subscribe(value => {
          if (this.searchForm.valid) {
            this.productService.filterProduct(value as string);
            this.searchForm.markAsTouched();
          }
        });

    this.productService.getProductObserver();
    this.productSubscription = this.productService.products$.subscribe((products) => {
      this.productsResult = [...products];
    });
    this.totalPriceSubscription = this.productService.totalPrice$.subscribe(total => this.totalPriceResult = total);
  }

  ngOnDestroy(): void {
    this.productSubscription.unsubscribe();
    this.totalPriceSubscription.unsubscribe();
    this.searchFormSubscription.unsubscribe();
    this.searchForm.reset();
  }


  cleanSearch(): void {
    this.productService.cleanSearch();
    this.searchForm.reset();
  }

  get products(): Product[] {
    return this.productService.computedProducts();
  }

  get totalPrice(): number {
    return this.productService.computedTotalPrice();
  }
}
