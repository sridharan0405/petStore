import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import categoriesData from '../data/categories.json';
import { CartService } from '../cart/cart.service';

interface Item { id: string; name: string; price: number; }
interface Product { id: string; name: string; imageUrl: string; items: Item[]; }
interface Category { id: string; name: string; description: string; imageUrl: string; products: Product[]; }

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './items.component.html',
  styleUrls: ['./items.component.css']
})
export class ItemsComponent implements OnInit {
  private cartService = inject(CartService);
  product: Product | undefined;
  items: Item[] = [];
  
  // NEW: Store the category ID so the back button can use it
  categoryId: string | null = null; 

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // NEW: Grab both IDs from the URL
    this.categoryId = this.route.snapshot.paramMap.get('categoryId');
    const productId = this.route.snapshot.paramMap.get('productId');

    const allCategories = categoriesData as Category[];
    
    // Find the product data
    for (const category of allCategories) {
      const foundProduct = category.products.find(p => p.id === productId);
      if (foundProduct) {
        this.product = foundProduct;
        this.items = foundProduct.items;
        break;
      }
    }
  }

  addToCart(item: Item): void {
    if(this.product){
      this.cartService.addToCart(item, this.product.imageUrl);
    }
    
  }
}