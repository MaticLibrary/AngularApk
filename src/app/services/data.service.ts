import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BlogPost {
  id: string;
  title: string;
  text: string;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly url = 'http://localhost:3000/api/posts';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<BlogPost[]> {
    return this.http.get<BlogPost[]>(this.url);
  }

  getById(id: string): Observable<BlogPost> {
    return this.http.get<BlogPost>(`${this.url}/${encodeURIComponent(id)}`);
  }
}
