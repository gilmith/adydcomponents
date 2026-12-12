import {Component, computed, input} from '@angular/core';
import {AdydLi} from "../model/adyd-li";
import {RouterLink, RouterLinkActive} from "@angular/router";

@Component({
  imports: [
    RouterLinkActive,
    RouterLink
  ],
  selector: 'adyd-side-panel',
  styleUrl: './adyd-side-panel.css',
  templateUrl: './adyd-side-panel.html',
})
export class AdydSidePanel {

  public listItems = input.required<AdydLi[]>()

  /** Clase del item activo definida en el tema (adyd-theme.css). Sustituye a la
   *  clase genérica 'active', que Bootstrap pinta con sus propios colores. */
  protected readonly activeClass = 'adyd-side-panel__item--active';

  constructor() {
  }

}
