import { TestBed } from '@angular/core/testing';

import { SubirfotoService } from './subirfoto.service';

describe('SubirfotoService', () => {
  let service: SubirfotoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SubirfotoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
