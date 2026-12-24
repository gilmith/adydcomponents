import { Meta, StoryObj } from '@storybook/angular';
import { AdydAcordion } from './adyd-acordion';

const meta: Meta<AdydAcordion> = {
  title: 'Moléculas/AdydAcordion',
  component: AdydAcordion,
  tags: ['autodocs'],
  args: {
    name: 'acordion-ejemplo',
    title: '¿Qué hay dentro del acordion?',
  },
  render: (args) => ({
    props: args,
    template: `
      <adyd-acordion [name]="name" [title]="title">
        <label for="campo-ejemplo">Escribe tu nombre</label>
        <input id="campo-ejemplo" type="text" placeholder="Nombre" />
      </adyd-acordion>
    `,
  }),
};

export default meta;
type Story = StoryObj<AdydAcordion>;

export const Default: Story = {};