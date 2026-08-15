import { Component, OnInit, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-edit-product',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css'
})
export class EditProduct implements OnInit {

  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  productId!: number;

  errorMessage = '';

  productForm = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit(): void {

    this.productId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.loadProduct();
  }

  loadProduct(): void {

    this.productService.getProductById(this.productId).subscribe({

      next: (product) => {

        this.productForm.patchValue({
          name: product.name,
          description: product.description,
          price: product.price
        });

      },

      error: (error) => {

        console.error('Error loading product:', error);

        this.errorMessage =
          'Unable to load the product details.';

      }

    });

  }

  onSubmit(): void {

    if (this.productForm.invalid) {

      this.productForm.markAllAsTouched();

      return;
    }

    const product = this.productForm.getRawValue();

    this.productService.updateProduct(this.productId, {
      name: product.name!,
      description: product.description!,
      price: product.price!
    }).subscribe({

      next: () => {

        this.router.navigate(['/products']);

      },

      error: (error) => {

        console.error('Error updating product:', error);

        this.errorMessage =
          'Unable to update the product.';

      }

    });

  }

}