// items.component.ts
import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CartService } from '../cart/cart.service';
import { VariantService } from '../services/variant.service';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './items.component.html',
  styleUrls: ['./items.component.css']
})
export class ItemsComponent implements OnInit {
  private cartService = inject(CartService);
  private variantService = inject(VariantService);
  private route = inject(ActivatedRoute);

  items = signal<any[]>([]);
  product = signal<any>(null); 
  categoryId = signal<string | null>(null);

  readonly imageBaseUrl = 'http://localhost:8090/images/';

  ngOnInit(): void {
    const categoryId = this.route.snapshot.paramMap.get('categoryId');
    const productId = this.route.snapshot.paramMap.get('productId');
    
    this.categoryId.set(categoryId);

    if (productId) {
      // 1. Fetch Product Metadata
      this.variantService.getProductById(productId).subscribe({
        next: (prodData) => this.product.set(prodData),
        error: (err) => console.error('Error fetching product:', err)
      });

      // 2. Fetch Variants
      this.variantService.getVariantsByProductId(productId).subscribe({
        next: (itemsData) => this.items.set(itemsData),
        error: (err) => console.error('Error fetching variants:', err)
      });
    }
  }

  addToCart(item: any): void {
    const imageUrl = this.imageBaseUrl + this.product().imageUrl;
    if (imageUrl) {
      // Use the imageUrl from the product metadata
      this.cartService.addToCart(item, imageUrl);
    }
  }
}