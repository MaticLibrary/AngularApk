import { Component, OnInit, ViewChild } from '@angular/core';
import {SearchBarComponent} from "../search-bar/search-bar.component";
import {BlogComponent} from "../blog/blog.component";

@Component({
 selector: 'app-blog-home',
 standalone: true,
 imports: [SearchBarComponent, BlogComponent],
 templateUrl: './blog-home.component.html',
 styleUrl: './blog-home.component.css'
})
export class BlogHomeComponent implements OnInit {

 public filterText: string = '';
 @ViewChild(BlogComponent) private blogComponent?: BlogComponent;

 constructor() {
 }

 ngOnInit(): void {
 }

 getName($event: string): void {
   this.filterText = $event;
 }

 refreshPosts(): void {
   this.blogComponent?.getAll();
 }
}