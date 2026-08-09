import { Routes } from '@angular/router';
import { BookList } from './components/book-list/book-list';
import { AddBook } from './components/add-book/add-book';
import { ViewBook } from './components/view-book/view-book';
import { EditBook } from './components/edit-book/edit-book';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'books',
    pathMatch: 'full'
  },

  {
    path: 'books',
    component: BookList
  },

  {
    path: 'books/add',
    component: AddBook
  },
  {
    path: 'books/view/:id',
    component: ViewBook
  },
  {
    path: 'books/edit/:id',
    component: EditBook
  }
];
