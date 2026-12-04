import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  standalone: true,
  selector: 'blog-item-image',
  styleUrl: './blog-item-image.css',
  templateUrl: './blog-item-image.html',
})
export class BlogItemImage {
  @Input() image?: string;
}
