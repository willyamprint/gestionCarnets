import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubirfotoComponent } from './subirfoto.component';

describe('SubirfotoComponent', () => {
  let component: SubirfotoComponent;
  let fixture: ComponentFixture<SubirfotoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubirfotoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubirfotoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
