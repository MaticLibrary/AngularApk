import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { provideRouter } from '@angular/router';
import { BlogItemDetailsComponent } from './blog-item-details.component';
import { DataService } from '../../services/data.service';

describe('BlogItemDetailsComponent', () => {
  let component: BlogItemDetailsComponent;
  let fixture: ComponentFixture<BlogItemDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogItemDetailsComponent],
      providers: [
        provideRouter([]),
        { provide: DataService, useValue: { getById: () => of({}) } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(BlogItemDetailsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
