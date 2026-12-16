import {Component, computed, input, output, TemplateRef} from '@angular/core';
import {NgTemplateOutlet} from "@angular/common";
import {CardItem} from "../model/card-item";

@Component({
    imports: [
        NgTemplateOutlet
    ],
  selector: 'adyd-grid',
  styleUrl: './adyd-grid.css',
  templateUrl: './adyd-grid.html',
})
export class AdydGrid {
    /** Plantilla opcional de la barra de búsqueda/selección, renderizada encima del grid. */
    public readonly selectbar = input<TemplateRef<unknown> | null>(null);

    /** Plantilla que debe contener cada carta individual. Se reutiliza en las celdas
     *  y se le pasa contexto `{ $implicit: item, item }` con la `CardItem` correspondiente
     *  a cada carta: admite tanto `let-item` (vía `$implicit`) como `let-item="item"`. */
    public readonly card = input<TemplateRef<{ $implicit: CardItem; item: CardItem }> | null>(null);

    /** Cartas a mostrar en la cuadrícula. */
    public readonly cardItems = input<CardItem[]>([]);

    /** Agrupa las cartas en filas de 3 para el renderizado. */
    public readonly cardRows = computed(() => {
        const items = this.cardItems();
        const rows: CardItem[][] = [];
        for (let i = 0; i < items.length; i += AdydGrid.CARDS_PER_ROW) {
            rows.push(items.slice(i, i + AdydGrid.CARDS_PER_ROW));
        }
        return rows;
    });

    /** Se dispara al abrir una carta, devolviendo el item pulsado. */
    public readonly itemOpen = output<CardItem>();


    /** Número de cartas por fila en la cuadrícula. */
    private static readonly CARDS_PER_ROW = 3;

    /** Marca la carta pulsada y notifica al consumidor mediante `itemOpen`. */
    protected open(item: CardItem): void {
        this.itemOpen.emit(item);
    }

}