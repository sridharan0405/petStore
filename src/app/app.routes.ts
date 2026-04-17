import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CategoryComponent } from './category/category.component';
import { ItemsComponent } from './items/items.component';
import { ItemDetailComponent } from './item-detail/item-detail.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
  { path: 'category/:id', component: CategoryComponent },
  { path: 'category/:categoryId/:productId', component: ItemsComponent},
  { path: 'category/:categoryId/:productId/:itemId', component: ItemDetailComponent }
];
