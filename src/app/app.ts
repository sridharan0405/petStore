import { Component , inject, computed} from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import categories from './data/categories.json';
import { CartService } from './cart/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RouterModule, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent{
  private cartService = inject(CartService);
  categories = categories;

  constructor(private router: Router) {}
  /**
   * Logical gateway for the Profile Icon
   */
  handleUserClick(): void {
    // We check the browser's local storage for our login flag
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    if (isLoggedIn) {
      // If true, send them to the Profile page
      this.router.navigate(['/profile']);
    } else {
      // If false or null, send them to the Login page
      this.router.navigate(['/login']);
    }

  }

  cartCount = computed(() => 
    this.cartService.items().reduce((acc, item) => acc + item.quantity, 0)
  );
}