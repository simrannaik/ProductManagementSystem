import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Book } from '../../models/book';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookList implements OnInit {

  private bookService = inject(BookService);

  books: Book[] = [];

  errorMessage = '';

  ngOnInit(): void {
    console.log('BOOK LIST STARTED');
    this.getBooks();
  }

  getBooks(): void {

    this.errorMessage = '';

    this.bookService.getBooks().subscribe({

      next: (data) => {
        console.log('BOOKS RECEIVED AFTER NAVIGATION:', data);
        this.books = data;
      },

      error: (error) => {
        console.error('ERROR getting books:', error);

        this.errorMessage =
          'Unable to load books. Please try again later.';
      }

    });
  }

  deleteBook(id: number): void {

  const confirmed = confirm(
    'Are you sure you want to delete this book?'
  );

  if (!confirmed) {
    return;
  }

  this.bookService.deleteBook(id).subscribe({

    next: () => {

      console.log('Book deleted successfully');

      // Refresh the list after deletion
      this.getBooks();

    },

    error: (error) => {

      console.error('Error deleting book:', error);

      this.errorMessage =
        'Unable to delete the book. Please try again.';

    }

  });

}
}