import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { VariantService } from '../services/variant.service'; // Import your service
import { CartService } from '../cart/cart.service';

@Component({
  selector: 'app-item-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item-detail.component.html',
  styleUrls: ['./item-detail.component.css']
})
export class ItemDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private variantService = inject(VariantService); // Inject the existing service
  private cartService = inject(CartService);

  // State Management with Signals
  item = signal<any | null>(null);
  product = signal<any>(null); 
  quantity = signal<number>(1);
  
  // URL configurations
  readonly imageBaseUrl = 'http://localhost:8090/images/';

  // Route parameters
  categoryId = '';
  productId = '';

  ngOnInit(): void {
    this.categoryId = this.route.snapshot.paramMap.get('categoryId') || '';
    this.productId = this.route.snapshot.paramMap.get('productId') || '';
    const itemId = this.route.snapshot.paramMap.get('itemId');

    if (this.productId && itemId) {
      this.variantService.getProductById(this.productId).subscribe({
        next: (prodData) => this.product.set(prodData),
        error: (err) => console.error('Error fetching product:', err)
      });
      this.fetchAndFilterItem(this.productId, itemId);
    }
  }

  /**
   * Uses your existing VariantService to fetch the list 
   * and finds the specific item by ID.
   */
  fetchAndFilterItem(productId: string, itemId: string) {
    this.variantService.getVariantsByProductId(productId).subscribe({
      next: (variants: any[]) => {
        const foundItem = variants.find(v => v.variantId === itemId);
        console.log(foundItem)
        if (foundItem) {
          this.item.set(foundItem);
        } else {
          console.error('Item not found in variants list');
        }
      },
      error: (err) => console.error('Error fetching variants:', err)
    });
  }

  // Quantity Handlers
  increaseQuantity() {
    if (this.quantity() < 10) {
      this.quantity.update(v => v + 1);
    }
  }

  decreaseQuantity() {
    if (this.quantity() > 1) {
      this.quantity.update(v => v - 1);
    }
  }

  // Cart Logic
  addToCart() {
    const currentItem = this.item();
    if (currentItem) {
      const fullImageUrl = currentItem.imageUrl 
        ? this.imageBaseUrl + currentItem.imageUrl 
        : 'https://via.placeholder.com/250';
        
      this.cartService.addToCart(currentItem, fullImageUrl);
      alert(`Added ${this.quantity()}x ${currentItem.name} to cart!`);
    }
  }
}