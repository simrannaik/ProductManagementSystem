import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Book } from '../../models/book';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-view-book',
  imports: [RouterLink],
  templateUrl: './view-book.html',
  styleUrl: './view-book.css'
})
export class ViewBook implements OnInit {

  private route = inject(ActivatedRoute);
  private bookService = inject(BookService);

  book: Book | null = null;

  errorMessage = '';

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.getBook(id);
  }

  getBook(id: number): void {

    this.bookService.getBookById(id).subscribe({

      next: (data) => {
        this.book = data;
      },

      error: (error) => {

        console.error('Error getting book:', error);

        this.errorMessage =
          'Unable to find the requested book.';

      }

    });

  }

}