import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarnetStoreComponent } from './carnet-store.component';

describe('CarnetStoreComponent', () => {
  let component: CarnetStoreComponent;
  let fixture: ComponentFixture<CarnetStoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarnetStoreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarnetStoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
