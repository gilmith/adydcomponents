import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormlyFieldConfig, FormlyModule } from '@ngx-formly/core';
import { FormlyBootstrapModule } from '@ngx-formly/bootstrap';
import { AdydForm } from './adyd-form';
import { AdydImgEditable } from '../adyd-img-editable/adyd-img-editable';

const formData: FormlyFieldConfig[] = [
  {
    key: 'id',
    type: 'input',
    props: {
      label: 'ID',
      description: 'Campo bloqueado',
      locked: true,
    },
  },
  {
    key: 'nombre',
    type: 'input',
    props: {
      label: 'Nombre',
      placeholder: 'Introduce el nombre',
      required: true,
    },
  },
  {
    key: 'email',
    type: 'input',
    props: {
      label: 'Email',
      type: 'email',
      placeholder: 'correo@ejemplo.com',
      required: true,
    },
  },
  {
    key: 'descripcion',
    type: 'textarea',
    props: {
      label: 'Descripción',
      placeholder: 'Escribe una descripción',
      rows: 3,
    },
  },
  {
    key: 'activo',
    type: 'checkbox',
    props: {
      label: 'Activo',
      description: 'Campo bloqueado',
      locked: true,
    },
  },
];

const initialModel = {
  id: 1,
  nombre: 'Aragorn',
  email: 'aragorn@example.com',
  descripcion: 'Montaraz del Norte y heredero de Gondor.',
  activo: true,
};

const meta: Meta<AdydForm> = {
  title: 'Moléculas/AdydForm',
  component: AdydForm,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        CommonModule,
        ReactiveFormsModule,
        FormlyModule.forRoot(),
        FormlyBootstrapModule,
        AdydImgEditable,
      ],
    }),
  ],
  args: {
    formlyFields: formData,
    editableModel: initialModel,
  },
  render: (args) => {
    const props = {
      ...args,
      formGroup: new FormGroup({}),
      savedModel: null as Record<string, unknown> | null,
      save(this: {
        formGroup: FormGroup;
        savedModel: Record<string, unknown> | null;
      }): void {
        this.savedModel = { ...this.formGroup.value };
      },
    };

    return {
      props,
      template: `
        <form [formGroup]="formGroup" (ngSubmit)="save()">
          <adyd-form
            [formGroupInputSignal]="formGroup"
            [formlyFields]="formlyFields"
            [editableModel]="editableModel">
            <adyd-img-editable
              fieldName="imagen"
              imageUrl="https://placehold.co/600x400"
              [showButtons]="true"
              title="Imagen">
            </adyd-img-editable>
          </adyd-form>

          <button type="submit" class="btn btn-primary mt-3">
            Guardar
          </button>

          <pre class="mt-3">Modelo actual: {{ formGroup.value | json }}</pre>
          <pre class="mt-3">Guardado: {{ savedModel | json }}</pre>
        </form>
      `,
    };
  },
};

export default meta;
type Story = StoryObj<AdydForm>;

export const Basico: Story = {};

