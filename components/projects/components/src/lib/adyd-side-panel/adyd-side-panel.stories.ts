import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { AdydSidePanel } from './adyd-side-panel';
import { AdydLi } from '../model/adyd-li';

const datosBasicos: AdydLi[] = [
  { label: 'Campañas', link: '/campanas' },
  { label: 'Personajes', link: '/personajes' },
  { label: 'Bestiario', link: '/bestiario' },
  { label: 'Hechizos', link: '/hechizos' },
];

const datosVarios: AdydLi[] = [
  { label: 'Campañas', link: '/campanas' },
  { label: 'Personajes', link: '/personajes' },
  { label: 'Bestiario', link: '/bestiario' },
  { label: 'Hechizos', link: '/hechizos' },
  { label: 'Torneos', link: '/torneos' },
  { label: 'Sesiones', link: '/sesiones' },
];

const meta: Meta<AdydSidePanel> = {
  title: 'Atomos/AdydSidePanel',
  component: AdydSidePanel,
  tags: ['autodocs'],
  argTypes: {
    listItems: { control: 'object', description: 'Lista de elementos (AdydLi) del panel lateral' },
  },
  decorators: [
    moduleMetadata({
      imports: [AdydSidePanel],
    }),
  ],
};

export default meta;
type Story = StoryObj<AdydSidePanel>;

export const Default: Story = {
  args: {
    listItems: datosBasicos,
  },
};

export const SinDatos: Story = {
  args: {
    listItems: [],
  },
};

export const VariosItems: Story = {
  args: {
    listItems: datosVarios,
  },
};