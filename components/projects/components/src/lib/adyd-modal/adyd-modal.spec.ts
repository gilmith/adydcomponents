import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydModal } from './adyd-modal';

describe('AdydModal', () => {
  let component: AdydModal;
  let fixture: ComponentFixture<AdydModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydModal],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydModal);
    component = fixture.componentInstance;
    // El input 'title' es obligatorio: se define antes del render.
    fixture.componentRef.setInput('title', 'Prueba de modal');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
