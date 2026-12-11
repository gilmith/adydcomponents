import { Component, OnInit, viewChild } from '@angular/core';
import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { AdydModal } from './adyd-modal';

/** Contenido de ejemplo del modal: solo un h1. */
@Component({
  selector: 'app-demo-title-content',
  standalone: true,
  template: `<h1>Contenido de ejemplo</h1>`,
})
class DemoTitleContent {}

/** Host de historia que abre el modal con contenido mínimo (un h1). */
@Component({
  selector: 'app-modal-story-host',
  standalone: true,
  imports: [AdydModal],
  template: `
    <button type="button" class="btn btn-primary" (click)="open()">Abrir modal</button>
    <lib-adyd-modal #modal title="Hechizo preparado" dialogId="demoDialog" />
  `,
})
class ModalStoryHost implements OnInit {
  protected readonly modal = viewChild<AdydModal>('modal');

  ngOnInit(): void {
    // Abre automáticamente para dejar la historia visible.
    setTimeout(() => this.open(), 100);
  }

  protected open(): void {
    this.modal()?.openWithComponent(DemoTitleContent, {});
  }
}

const meta: Meta<AdydModal> = {
  title: 'Organismos/AdydModal',
  component: AdydModal,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [ModalStoryHost] })],
};

export default meta;
type Story = StoryObj<AdydModal>;

/** Abre el modal con un contenido de ejemplo que solo muestra un h1. */
export const Basico: Story = {
  render: () => ({
    template: `<app-modal-story-host></app-modal-story-host>`,
  }),
};