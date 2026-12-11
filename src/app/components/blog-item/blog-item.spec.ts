import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BlogItem } from './blog-item';

describe('BlogItem', () => {
  let component: BlogItem;
  let fixture: ComponentFixture<BlogItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogItem],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BlogItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
