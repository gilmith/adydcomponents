import { Meta, StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';
import { AdydChip } from './adyd-chip';
import { AdydChipItem } from '../model/adyd-chip-item';

const chipBase: AdydChipItem = { id: 1, label: 'Chip de ejemplo', direction: true, lastModificationDate: new Date() };

const meta: Meta<AdydChip> = {
  title: 'Átomos/AdydChip',
  component: AdydChip,
  tags: ['autodocs'],
  args: {
    adydChipItemInputSignal: chipBase,
    outputSignal: fn(),
  },
  argTypes: {
    adydChipItemInputSignal: {
      control: 'object',
      description: 'Datos del chip: id, label y estado del marcador (direction).',
    },
    outputSignal: {
      control: false,
      description: 'Emite el chip con el estado del marcador invertido al pulsarlo.',
    },
  },
};

export default meta;
type Story = StoryObj<AdydChip>;

export const Default: Story = {
  args: {
    adydChipItemInputSignal: { 
      id: 1, 
      label: 'Chip de ejemplo', 
      direction: true, 
      lastModificationDate: new Date() 
    },
  },
};

export const MarcadorAlterno: Story = {
  name: 'Marcador alterno',
  args: {
    adydChipItemInputSignal: { ...chipBase, id: 2, direction: false, lastModificationDate: new Date() },
  },
};
