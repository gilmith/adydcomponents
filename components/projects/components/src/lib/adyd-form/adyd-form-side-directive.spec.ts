import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormlyFieldConfig, FormlyModule } from '@ngx-formly/core';
import { FormlyBootstrapModule } from '@ngx-formly/bootstrap';
import { AdydForm } from './adyd-form';

const FIELDS: FormlyFieldConfig[] = [
  { key: 'nombre', type: 'input', props: { label: 'Nombre' } },
];

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, AdydForm],
  template: `
    <form [formGroup]="fg">
      <adyd-form [formGroupInputSignal]="fg" [formlyFields]="f" [editableModel]="{}">
        <div adydFormSide class="side-content">LATERAL</div>
      </adyd-form>
    </form>
  `,
})
class SideHostComponent {
  readonly fg = new FormGroup({ nombre: new FormControl('') });
  readonly f = FIELDS;
}

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, AdydForm],
  template: `
    <form [formGroup]="fg">
      <adyd-form [formGroupInputSignal]="fg" [formlyFields]="f" [editableModel]="{}">
        <div class="normal-content">NORMAL</div>
      </adyd-form>
    </form>
  `,
})
class PlainHostComponent {
  readonly fg = new FormGroup({ nombre: new FormControl('') });
  readonly f = FIELDS;
}

function configure(components: any[]) {
  TestBed.resetTestingModule();
  TestBed.configureTestingModule({
    imports: [ReactiveFormsModule, FormlyModule.forRoot(), FormlyBootstrapModule, ...components],
  });
}

function countTracks(value: string): number {
  return value.match(/minmax\([^)]*\)|[^\s]+/g)?.length ?? 0;
}

describe('AdydForm — layout lateral con [adydFormSide]', () => {
  it('con [adydFormSide] proyecta el contenido y aplica la retícula de dos columnas', () => {
    configure([SideHostComponent]);
    const host = TestBed.createComponent(SideHostComponent);
    host.detectChanges();

    // El elemento marcado se proyecta dentro del formulario.
    expect(host.nativeElement.querySelector('.side-content')).not.toBeNull();

    // El contenedor pasa a retícula de dos columnas (CSS :has()).
    const container = host.nativeElement.querySelector('.container');
    const columns = countTracks(getComputedStyle(container).gridTemplateColumns);
    expect(columns).toBe(2);
  });

  it('sin [adydFormSide] mantiene una sola columna y el contenido sobre el formulario', () => {
    configure([PlainHostComponent]);
    const host = TestBed.createComponent(PlainHostComponent);
    host.detectChanges();

    expect(host.nativeElement.querySelector('.normal-content')).not.toBeNull();

    const container = host.nativeElement.querySelector('.container');
    const columns = countTracks(getComputedStyle(container).gridTemplateColumns);
    expect(columns).toBe(1);
  });
});