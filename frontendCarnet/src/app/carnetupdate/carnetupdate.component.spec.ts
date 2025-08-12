import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarnetupdateComponent } from './carnetupdate.component';

describe('CarnetupdateComponent', () => {
  let component: CarnetupdateComponent;
  let fixture: ComponentFixture<CarnetupdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarnetupdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarnetupdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
