import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarnetitularComponent } from './carnetitular.component';

describe('CarnetitularComponent', () => {
  let component: CarnetitularComponent;
  let fixture: ComponentFixture<CarnetitularComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarnetitularComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarnetitularComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
