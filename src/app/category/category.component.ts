import { Component , OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
import categories from '../data/categories.json';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent implements OnInit {
  category: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // 1. Subscribe to params instead of using snapshot
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.loadCategoryData(id);
    });
  }

  loadCategoryData(id: String) {
    // 3. Find the specific category from your JSON
    this.category = categories.find(c => c.id == id);
  }
}
