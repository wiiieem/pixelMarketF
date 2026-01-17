import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadAsset } from './upload-asset';

describe('UploadAsset', () => {
  let component: UploadAsset;
  let fixture: ComponentFixture<UploadAsset>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UploadAsset]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UploadAsset);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
