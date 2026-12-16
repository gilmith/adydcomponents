import { Component, Input } from '@angular/core';
import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { AdydGrid } from './adyd-grid';
import { AdydCard } from '../adyd-card/adyd-card';
import { CardItem } from '../model/card-item';

/** Datos mock de la historia: un mazo de cartas de ejemplo. */
const demoCards: CardItem[] = Array.from({ length: 9 }, (_, index) => ({
    id: index + 1,
    url: `https://placehold.co/220x300?text=${index + 1}`,
    title: `Carta ${index + 1}`,
    description: 'Muestra de carta para la historia del grid.',
}));

/** Host de historia que pasa las plantillas selectbar y card al grid.
 *  `cardTemplate` declara `let-item`: el grid le pasa contexto `{ $implicit }`
 *  (la `CardItem` correspondiente a cada celda). */
@Component({
    selector: 'app-grid-story-host',
    standalone: true,
    imports: [AdydGrid, AdydCard],
    template: `
        <ng-template #selectbarTemplate>
            <div class="d-flex gap-2">
                <input type="search" class="form-control" placeholder="Buscar carta..." />
                <button type="button" class="btn btn-outline-secondary">Filtrar</button>
            </div>
        </ng-template>

        <ng-template #cardTemplate let-item>
            <adyd-card [id]="item.id" [tooltipText]="item.description" theme="parchment">
                <img [src]="item.url" [alt]="item.title" />
            </adyd-card>
        </ng-template>

        <adyd-grid
            [selectbar]="selectbarTemplate"
            [card]="cardTemplate"
            [cardItems]="cards"
            (itemOpen)="onItemOpen($event)"
        ></adyd-grid>

        @if (lastOpened) {
            <p class="mt-3 text-body-secondary">
                Última carta abierta: {{ lastOpened.title }} (id {{ lastOpened.id }})
            </p>
        }
    `,
})
class GridStoryHost {
    /** Número de cartas visibles del mazo de ejemplo (por defecto, todas). */
    @Input() cardCount = demoCards.length;

    /** Cartas concretas que se pasan como argumento. Si se proporcionan,
     *  tienen prioridad sobre el recorte por `cardCount`. */
    @Input() items: CardItem[] | null = null;

    /** Mocks de `CardItem[]` que el grid recorre con `@for`: las pasadas como
     *  argumento o, si no, recortadas del mazo a `cardCount`. */
    protected get cards(): CardItem[] {
        return this.items ?? demoCards.slice(0, this.cardCount);
    }

    protected lastOpened: CardItem | null = null;

    /** Reacciona al output `itemOpen` para demostrar la comunicación del evento. */
    protected onItemOpen(item: CardItem): void {
        this.lastOpened = item;
    }
}

const meta: Meta<AdydGrid> = {
    title: 'Organismos/AdydGrid',
    component: AdydGrid,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [GridStoryHost] })],
};

export default meta;
type Story = StoryObj<AdydGrid>;

/** Muestra el grid completo con datos mock: buscador arriba y fila de cartas. */
export const Basico: Story = {
    render: () => ({
        template: `<app-grid-story-host></app-grid-story-host>`,
    }),
};

/** Cartas concretas para la variante de seis: se pasan como argumento al host. */
const seisCards: CardItem[] = demoCards.slice(0, 6);

/** Variante con 6 cartas pasadas como argumento: se reparten en dos filas de 3. */
export const SeisCartas: Story = {
    render: () => ({
        props: { items: seisCards },
        template: `<app-grid-story-host [items]="items"></app-grid-story-host>`,
    }),
};