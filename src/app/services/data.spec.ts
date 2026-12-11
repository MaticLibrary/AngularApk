import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { DataService } from './data.service';

describe('DataService', () => {
  let service: DataService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(DataService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads all posts', () => {
    const posts = [{ id: '1', title: 'Post', text: 'Text', image: 'image.jpg' }];

    service.getAll().subscribe((result) => expect(result).toEqual(posts));

    http.expectOne('http://localhost:3000/api/posts').flush(posts);
  });

  it('loads one post by id', () => {
    const post = { id: 'a/b', title: 'Post', text: 'Text', image: 'image.jpg' };

    service.getById(post.id).subscribe((result) => expect(result).toEqual(post));

    http.expectOne('http://localhost:3000/api/posts/a%2Fb').flush(post);
  });
});
