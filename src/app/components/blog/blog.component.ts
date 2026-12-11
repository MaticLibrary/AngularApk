import { Component, OnInit, Input, ChangeDetectorRef, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { DataService, BlogPost } from '../../services/data.service';
import { BlogItem } from '../blog-item/blog-item';
import { FilterTextPipe } from '../../pipes/filter-text.pipe';

@Component({
  selector: 'blog',
  standalone: true,
  imports: [BlogItem, AsyncPipe, FilterTextPipe],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class BlogComponent implements OnInit {
  @Input() filterText = '';
  items$!: Observable<BlogPost[]>;
  private readonly cdr = inject(ChangeDetectorRef);

  constructor(private readonly service: DataService) {}

  ngOnInit(): void {
    this.getAll();
  }

  getAll(): void {
    this.items$ = this.service.getAll();
    this.cdr.markForCheck();
  }
}
