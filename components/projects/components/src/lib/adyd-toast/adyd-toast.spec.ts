import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydToast } from './adyd-toast';

describe('AdydToast', () => {
  let component: AdydToast;
  let fixture: ComponentFixture<AdydToast>;

  const inputs = { title: 'Título', message: 'Mensaje de prueba', type: 'success' as const };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydToast],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydToast);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', inputs.title);
    fixture.componentRef.setInput('message', inputs.message);
    fixture.componentRef.setInput('type', inputs.type);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('aplica la clase de variante según el tipo', () => {
    const toast = fixture.nativeElement.querySelector('.adnd-toast');
    expect(toast.classList.contains('adnd-toast--success')).toBe(true);
  });

  it('incluye la clase .show requerida por Bootstrap para ser visible', () => {
    const toast = fixture.nativeElement.querySelector('.adnd-toast');
    expect(toast.classList.contains('show')).toBe(true);
  });

  it('usa data-bs-dismiss="toast" en el botón de cierre (Bootstrap nativo)', () => {
    const close = fixture.nativeElement.querySelector('.adnd-toast__close');
    expect(close.getAttribute('data-bs-dismiss')).toBe('toast');
  });

  it('elimina el toast al instante al pulsar el botón de cierre', () => {
    let closed = false;
    component.onClosed.subscribe(() => (closed = true));

    fixture.nativeElement.querySelector('.adnd-toast__close').click();
    fixture.detectChanges();

    expect(closed).toBe(true);
    expect(fixture.nativeElement.querySelector('.adnd-toast')).toBeNull();
  });
});