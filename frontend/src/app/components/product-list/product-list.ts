import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

  private productService = inject(ProductService);

  products: Product[] = [];

  loading = false;

  errorMessage = '';

  ngOnInit(): void {

    console.log('PRODUCT LIST STARTED');

    this.getProducts();
  }

  getProducts(): void {

    this.loading = true;
    this.errorMessage = '';

    this.productService.getProducts().subscribe({

      next: (data) => {

        console.log('PRODUCTS RECEIVED:', data);

        this.products = data;

        this.loading = false;
      },

      error: (error) => {

        console.error('ERROR getting products:', error);

        this.errorMessage =
          'Unable to load products. Please try again later.';

        this.loading = false;
      }

    });
  }

  deleteProduct(id: number): void {

    const confirmed = confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmed) {
      return;
    }

    this.productService.deleteProduct(id).subscribe({

      next: () => {

        console.log('Product deleted successfully');

        this.getProducts();
      },

      error: (error) => {

        console.error('Error deleting product:', error);

        this.errorMessage =
          'Unable to delete the product. Please try again.';

      }

    });

  }

}