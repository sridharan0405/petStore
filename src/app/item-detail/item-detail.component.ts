import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import categoriesData from '../data/categories.json';

interface Item { id: string; name: string; price: number; }
interface Product { id: string; name: string; imageUrl: string; items: Item[]; }
interface Category { id: string; name: string; description: string; imageUrl: string; products: Product[]; }

@Component({
  selector: 'app-item-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item-detail.component.html',
  styleUrls: ['./item-detail.component.css']
})
export class ItemDetailComponent implements OnInit {
  item: Item | undefined;
  product: Product | undefined;
  category: Category | undefined;
  quantity: number = 1;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const itemId = this.route.snapshot.paramMap.get('itemId');
    const allCategories = categoriesData as Category[];

    // Search through the nested JSON to find the exact item and its parents
    for (const cat of allCategories) {
      for (const prod of cat.products) {
        const foundItem = prod.items.find(i => i.id === itemId);
        if (foundItem) {
          this.item = foundItem;
          this.product = prod;
          this.category = cat;
          return; // Stop searching once we find it!
        }
      }
    }
  }

  increaseQuantity() {
    if (this.quantity < 10) this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) this.quantity--;
  }

  addToCart() {
    if (this.item) {
      alert(`Added ${this.quantity}x ${this.item.name} to cart!`);
    }
  }
}