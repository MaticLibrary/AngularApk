import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data';
import { BlogItem } from '../blog-item/blog-item';

@Component({
  selector: 'blog',
  standalone: true,
  imports: [BlogItem],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class Blog implements OnInit {
  public items: ReturnType<DataService['getAll']> = [];

  constructor(private service: DataService) {}

  ngOnInit(): void {
    this.items = this.service.getAll();
  }
}
