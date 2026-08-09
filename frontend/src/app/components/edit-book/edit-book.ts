import { Component, OnInit, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-edit-book',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-book.html',
  styleUrl: './edit-book.css'
})
export class EditBook implements OnInit {

  private fb = inject(FormBuilder);
  private bookService = inject(BookService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  bookId!: number;

  errorMessage = '';

  bookForm = this.fb.group({
    title: ['', Validators.required],
    author: ['', Validators.required],
    genre: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit(): void {

    this.bookId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.loadBook();
  }

  loadBook(): void {

    this.bookService.getBookById(this.bookId).subscribe({

      next: (book) => {

        this.bookForm.patchValue({
          title: book.title,
          author: book.author,
          genre: book.genre,
          price: book.price
        });

      },

      error: (error) => {

        console.error('Error loading book:', error);

        this.errorMessage =
          'Unable to load the book details.';

      }

    });

  }

  onSubmit(): void {

    if (this.bookForm.invalid) {

      this.bookForm.markAllAsTouched();

      return;
    }

    const book = this.bookForm.getRawValue();

    this.bookService.updateBook(this.bookId, {
      title: book.title!,
      author: book.author!,
      genre: book.genre!,
      price: book.price!
    }).subscribe({

      next: () => {

        this.router.navigate(['/books']);

      },

      error: (error) => {

        console.error('Error updating book:', error);

        this.errorMessage =
          'Unable to update the book.';

      }

    });

  }

}