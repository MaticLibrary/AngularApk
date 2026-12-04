import { Component, Input } from '@angular/core';
import { SummaryPipe } from '../../pipes/summary-pipe';

@Component({
  selector: 'blog-item-text',
  standalone: true,
  imports: [SummaryPipe],
  styleUrl: './blog-item-text.css',
  templateUrl: './blog-item-text.html',
})
export class BlogItemText {
  @Input() text?: string;
}
