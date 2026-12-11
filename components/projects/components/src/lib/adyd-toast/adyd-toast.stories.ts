import { Meta, StoryObj } from '@storybook/angular';
// Bootstrap JS necesario para que data-bs-dismiss="toast" funcione en los stories.
import 'bootstrap';
import { AdydToast } from './adyd-toast';

const meta: Meta<AdydToast> = {
  title: 'Moléculas/AdydToast',
  component: AdydToast,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<AdydToast>;

export const Success: Story = {
  name: 'Éxito',
  args: {
    title: 'Hechizo preparado',
    message: 'Todos los requisitos necesarios fueron cumplidos.',
    type: 'success',
  },
};

export const Error: Story = {
  name: 'Error',
  args: {
    title: 'Hechizo fallido',
    message: 'No hay componentes materiales suficientes para lanzarlo.',
    type: 'error',
  },
};

export const Info: Story = {
  name: 'Información',
  args: {
    title: 'Descanso concedido',
    message: 'Un descanso largo restaura tus puntos de golpe.',
    type: 'info',
  },
};