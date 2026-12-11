import { Component, Input } from '@angular/core';
import { SummaryPipe } from '../../pipes/summary-pipe';
import {RouterLink} from "@angular/router";

@Component({
  selector: 'blog-item-text',
  standalone: true,
  imports: [SummaryPipe, RouterLink],
  styleUrl: './blog-item-text.css',
  templateUrl: './blog-item-text.html',
})
export class BlogItemText {
  @Input() text?: string;
  @Input() id?: string;
}
