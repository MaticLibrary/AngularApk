import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BlogItemText } from './blog-item-text';

describe('BlogItemText', () => {
  let component: BlogItemText;
  let fixture: ComponentFixture<BlogItemText>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogItemText],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BlogItemText);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
