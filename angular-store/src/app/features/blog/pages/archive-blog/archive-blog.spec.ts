import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArchiveBlog } from './archive-blog';

describe('ArchiveBlog', () => {
  let component: ArchiveBlog;
  let fixture: ComponentFixture<ArchiveBlog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArchiveBlog],
    }).compileComponents();

    fixture = TestBed.createComponent(ArchiveBlog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
