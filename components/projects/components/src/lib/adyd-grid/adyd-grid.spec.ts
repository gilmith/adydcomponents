import { Component, Input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydGrid } from './adyd-grid';
import { CardItem } from '../model/card-item';

const cards: CardItem[] = [
    { id: 1, url: 'https://example.com/1', title: 'Carta uno', description: 'Descripción de la carta uno' },
    { id: 2, url: 'https://example.com/2', title: 'Carta dos', description: 'Descripción de la carta dos' },
];

/** Host de prueba que enlaza plantillas reales y datos mock al grid. */
@Component({
    selector: 'adyd-grid-test-host',
    imports: [AdydGrid],
    template: `
        <ng-template #selectbarTpl><span class="slot-selectbar">buscador</span></ng-template>
        <ng-template #cardTpl><span class="slot-card">carta</span></ng-template>
        <adyd-grid
            [selectbar]="selectbarTpl"
            [card]="cardTpl"
            [cardItems]="items"
            (itemOpen)="opened.push($event)"
        ></adyd-grid>
    `,
})
class GridTestHostComponent {
    @Input() items: CardItem[] = [];

    /** Eventos acumulados desde el output `itemOpen` del grid. */
    public readonly opened: CardItem[] = [];
}

describe('AdydGrid', () => {
    let hostFixture: ComponentFixture<GridTestHostComponent>;

    /**
     * jsdom no implementa los métodos de la API de `<dialog>` (showModal/close).
     * En el navegador real sí existen; se stubbean aquí para que el grid
     * pueda abrir y cerrar el lightbox durante los tests sin lanzar TypeError.
     */
    function stubDialogApi(): void {
        const dialogProto = (window as unknown as {
            HTMLDialogElement?: { prototype: Partial<HTMLDialogElement> };
        }).HTMLDialogElement?.prototype;
        if (dialogProto) {
            Object.assign(dialogProto, { showModal: () => true, close: () => undefined });
        }
    }

    function setupHost(items: CardItem[]): void {
        hostFixture = TestBed.createComponent(GridTestHostComponent);
        hostFixture.componentInstance.items = items;
        hostFixture.detectChanges();
    }

    beforeEach(async () => {
        stubDialogApi();
        await TestBed.configureTestingModule({
            imports: [GridTestHostComponent],
        }).compileComponents();
    });

    it('should create', () => {
        setupHost([]);
        expect(hostFixture.componentInstance).toBeTruthy();
    });

    it('should render a trigger for every card item', () => {
        setupHost(cards);
        const triggers = hostFixture.nativeElement.querySelectorAll('.adyd-carousel__trigger');
        expect(triggers.length).toBe(cards.length);
    });

    it('should group cards into rows of three', () => {
        const five = Array.from({ length: 5 }, (_, i) => ({
            id: i + 1, url: '', title: `Carta ${i + 1}`, description: ''
        }));

        setupHost(five);

        const nodes = Array.from(
            hostFixture.nativeElement.querySelectorAll('.row'),
            (node: unknown) => node as Element
        );
        const rows = nodes.filter(row => row.querySelector('.adyd-carousel__trigger') !== null);

        expect(rows.length).toBe(2);
        expect(rows[0].querySelectorAll('.adyd-carousel__trigger').length).toBe(3);
        expect(rows[1].querySelectorAll('.adyd-carousel__trigger').length).toBe(2);
    });

    it('should not render triggers without card items', () => {
        setupHost([]);
        expect(hostFixture.nativeElement.querySelector('.adyd-carousel__trigger')).toBeNull();
    });

    it('should expose an aria-label per card', () => {
        setupHost(cards);
        const labels = Array.from(
            hostFixture.nativeElement.querySelectorAll('[aria-label]'),
            (el: Element) => el.getAttribute('aria-label')
        );
        expect(labels).toContain(`Ver ${cards[0].title}`);
    });

    it('should project the selectbar template', () => {
        setupHost(cards);
        expect(hostFixture.nativeElement.querySelector('.slot-selectbar')).toBeTruthy();
    });

    it('should project the card template for every item', () => {
        setupHost(cards);
        expect(hostFixture.nativeElement.querySelectorAll('.slot-card').length).toBe(cards.length);
    });

    it('should emit the opened card through itemOpen', () => {
        setupHost(cards);
        (hostFixture.nativeElement.querySelector('.adyd-carousel__trigger') as HTMLElement).click();

        expect(hostFixture.componentInstance.opened.length).toBe(1);
        expect(hostFixture.componentInstance.opened[0].id).toBe(cards[0].id);
    });
});