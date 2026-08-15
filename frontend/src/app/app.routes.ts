import { Routes } from '@angular/router';

import { ProductList } from './components/product-list/product-list';
import { AddProduct } from './components/add-product/add-product';
import { ViewProduct } from './components/view-product/view-product';
import { EditProduct } from './components/edit-product/edit-product';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },

  {
    path: 'products',
    component: ProductList
  },

  {
    path: 'products/add',
    component: AddProduct
  },

  {
    path: 'products/view/:id',
    component: ViewProduct
  },

  {
    path: 'products/edit/:id',
    component: EditProduct
  }

];