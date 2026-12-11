import {Meta, StoryObj, moduleMetadata} from '@storybook/angular';
import {FormlyFieldConfig, FormlyModule} from '@ngx-formly/core';
import {FormlyBootstrapModule} from '@ngx-formly/bootstrap';
import {AdydNavBarCustom} from './adyd-nav-bar-custom';
import {NavBarButton} from '../model/nav-bar-button';

const selectFields: FormlyFieldConfig[] = [
  { key: 'rol', type: 'select', props: { label: 'Rol', options: [{ label: 'Guerrero' }, { label: 'Mago' }] } },
  { key: 'resistencia', type: 'select', props: { label: 'Resistencia', options: [{ label: 'Fuego' }, { label: 'Hielo' }] } },
];

const buttons: NavBarButton[] = [
  { action: 'save', label: 'Guardar', variant: 'primary', icon: 'bi bi-check-lg' },
  { action: 'cancel', label: 'Cancelar', variant: 'secondary', icon: 'bi bi-x-lg' },
];

const meta: Meta<AdydNavBarCustom> = {
  title: 'Moléculas/AdydNavBarCustom',
  component: AdydNavBarCustom,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [FormlyModule.forRoot(), FormlyBootstrapModule],
    }),
  ],
  args: { selectArray: selectFields, selectModel: {}, buttonArray: buttons },
};

export default meta;
type Story = StoryObj<AdydNavBarCustom>;
export const Basico: Story = {};
export const Vacio: Story = { args: { selectArray: [], buttonArray: [] } };
