import { TestBed } from '@angular/core/testing';

import { Lorem } from './lorem';

describe('Lorem', () => {
  let service: Lorem;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Lorem);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
