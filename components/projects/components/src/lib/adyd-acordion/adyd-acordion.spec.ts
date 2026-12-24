import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydAcordion } from './adyd-acordion';

describe('AdydAcordion', () => {
  let component: AdydAcordion;
  let fixture: ComponentFixture<AdydAcordion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydAcordion],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydAcordion);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('name', 'item-1');
    fixture.componentRef.setInput('title', 'Título');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle the is-active class on click', () => {
    const details = fixture.nativeElement.querySelector('.adyd-accordion__item');
    const header = details.querySelector('.adyd-accordion__header');

    // Arranca activo (details open): el primer click lo desactiva
    expect(details.classList).toContain('is-active');
    header.click();
    fixture.detectChanges();

    expect(details.classList).not.toContain('is-active');

    // Un segundo click lo reactiva
    header.click();
    fixture.detectChanges();

    expect(details.classList).toContain('is-active');
  });
});