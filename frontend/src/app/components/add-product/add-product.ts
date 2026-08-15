import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-add-product',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {

  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);

  productForm = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]]
  });

  errorMessage = '';

  onSubmit(): void {

    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const product = this.productForm.getRawValue();

    this.productService.addProduct({
      name: product.name!,
      description: product.description!,
      price: product.price!
    }).subscribe({

      next: () => {
        console.log('Product added successfully!');

        setTimeout(() => {
          this.router.navigate(['/products']);
        }, 100);

      },

      error: (error) => {
        console.error('Error adding product:', error);
        this.errorMessage = 'Unable to add product.';
      }

    });
  }
}