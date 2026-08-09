import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { BookService } from '../../services/book.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-add-book',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css'
})
export class AddBook {

  private fb = inject(FormBuilder);
  private bookService = inject(BookService);
  private router = inject(Router);

  bookForm = this.fb.group({
    title: ['', Validators.required],
    author: ['', Validators.required],
    genre: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]]
  });

  errorMessage = '';

  onSubmit(): void {

    if (this.bookForm.invalid) {
      this.bookForm.markAllAsTouched();
      return;
    }

    const book = this.bookForm.getRawValue();

    this.bookService.addBook({
      title: book.title!,
      author: book.author!,
      genre: book.genre!,
      price: book.price!
    }).subscribe({

      next: () => {
        console.log('Book added successfully!')

        setTimeout(()=> {
          this.router.navigate(['/books']);
        }, 100);
        
      },

      error: (error) => {
        console.error('Error adding book:', error);
        this.errorMessage = 'Unable to add book.';
      }

    });
  }
}