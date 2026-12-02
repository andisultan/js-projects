import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArchiveProduct } from './archive-product';

describe('ArchiveProduct', () => {
  let component: ArchiveProduct;
  let fixture: ComponentFixture<ArchiveProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArchiveProduct],
    }).compileComponents();

    fixture = TestBed.createComponent(ArchiveProduct);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
