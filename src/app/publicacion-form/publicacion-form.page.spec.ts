import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PublicacionFormPage } from './publicacion-form.page';

describe('PublicacionFormPage', () => {
  let component: PublicacionFormPage;
  let fixture: ComponentFixture<PublicacionFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PublicacionFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
