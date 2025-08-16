import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidarfotoComponent } from './validarfoto.component';

describe('ValidarfotoComponent', () => {
  let component: ValidarfotoComponent;
  let fixture: ComponentFixture<ValidarfotoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidarfotoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidarfotoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
