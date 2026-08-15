import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-view-product',
  imports: [RouterLink],
  templateUrl: './view-product.html',
  styleUrl: './view-product.css'
})
export class ViewProduct implements OnInit {

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product: Product | null = null;

  errorMessage = '';

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.getProduct(id);
  }

  getProduct(id: number): void {

    this.productService.getProductById(id).subscribe({

      next: (data) => {
        this.product = data;
      },

      error: (error) => {

        console.error('Error getting product:', error);

        this.errorMessage =
          'Unable to find the requested product.';

      }

    });

  }

}