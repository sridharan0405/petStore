import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CategoryComponent } from './category/category.component';
import { ItemsComponent } from './items/items.component';
import { ItemDetailComponent } from './item-detail/item-detail.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { OrderAddressComponent } from './order-address/order-address.component';
import { ProfileComponent } from './profile/profile.component';
import { CartComponent } from './cart/cart.component';
import { OrderConfirmationComponent } from './orderConfirmation/orderConfirmation.component';
import { OrderSummaryComponent } from './orderSummary/orderSummary.component';
import { MyOrdersComponent } from './myOrders/myOrders.component';
import { SearchComponent } from './search/search.component';
import { cartGuard } from './cart/cart.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'category/:categoryId', component: CategoryComponent },
  { path: 'category/:categoryId/:productId', component: ItemsComponent},
  { path: 'category/:categoryId/:productId/:itemId', component: ItemDetailComponent },
  {path:'login',component:LoginComponent},
  {path:'register',component:RegisterComponent},
  {path:'cart/order-address',component:OrderAddressComponent},
  {path: 'cart', component: CartComponent,canActivate: [cartGuard]},
  {path: 'cart/orderConfirmation', component: OrderConfirmationComponent},
  {path: 'cart/orderSummary', component: OrderSummaryComponent},
  {path: 'profile/myOrders', component: MyOrdersComponent},
  {path:'profile',component:ProfileComponent},
  { path: 'search/:query', component: SearchComponent }

];
