import {computed, inject, Injectable, OnDestroy, signal} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {BehaviorSubject, catchError, of, share, Subscription} from "rxjs";
import {Product} from "../interfaces/product.interface";

@Injectable({
  providedIn: 'root'
})
export class ProductsService implements OnDestroy {

  private readonly http = inject(HttpClient);
  private readonly URL = 'https://api.escuelajs.co/api/v1/products';
  private products = signal<Product[]>([]);
  private totalPrice = signal<number>(0);

  computedProducts = computed<Product[]>(() => this.products());
  computedTotalPrice = computed<number>(() => this.totalPrice());

  private productsSubject$ = new BehaviorSubject<Product[]>([]);
  private totalPriceSubject$ = new BehaviorSubject<number>(0);

  products$ = this.productsSubject$.asObservable();
  totalPrice$ = this.totalPriceSubject$.asObservable();

  private totalPriceSubscription!: Subscription;
  private persisProducts: Product[] = [];

  constructor() {
    this.totalPriceSubscription = this.products$.subscribe((products: Product[]) => {
      this.totalPriceSubject$.next(products.map(product => product.price).reduce((price, total) => price + total, 0));
    })
  }

  ngOnDestroy(): void {
    this.totalPriceSubscription.unsubscribe();
  }

  getProducts(): void {
    if (this.products().length) return;

    this.http.get<Product[]>(this.URL)
        .pipe(
            share(),
            catchError(() => of([]))
        )
        .subscribe({
          next: (products: Product[]) => {
            this.products.set(products);
            this.totalPrice.set(products.map(product => product.price).reduce((price, total) => price + total, 0));
          },
          error: (err) => console.log(err),
          complete: () => console.log('complete')
        });
  }

  getProductObserver(): void {
    if (this.productsSubject$.getValue().length) return;
    this.http.get<Product[]>(this.URL)
        .pipe(
            share(),
            catchError(() => of([]))
        ).subscribe((products: Product[]) => {
      this.productsSubject$.next(products);
    })
  }

  filterProduct(name: string): void {
    const products = this.productsSubject$.getValue();
    this.persisProducts = [...products];
    this.productsSubject$.next(products.filter(product => product.title.toLowerCase().includes(name.toLowerCase())));
  }

  cleanSearch(): void {
    this.productsSubject$.next(this.persisProducts);
  }
}
