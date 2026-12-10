import {Component, input, output} from '@angular/core';
import {FormlyFieldConfig, FormlyModule, FormlyValueChangeEvent} from "@ngx-formly/core";
import {NavBarButton} from "../model/nav-bar-button";

@Component({
  imports: [
    FormlyModule
  ],
  selector: 'adyd-nav-bar-custom',
  styleUrl: './adyd-nav-bar-custom.css',
  templateUrl: './adyd-nav-bar-custom.html',
})
export class AdydNavBarCustom<T extends Record<string, any> = Record<string, any>>  {

  /** Selects Formly de la barra. */
  public selectArray = input<FormlyFieldConfig[]>();
  /** Modelo que comparten los selects. */
  public selectModel = input<T>();
  /** Botones nativos de la barra (no son campos Formly). */
  public buttonArray = input<NavBarButton[]>();
  /** Emite el botón pulsado completo; distingue por `action`. */
  public buttonClick = output<NavBarButton>();
  /** Emite qué select cambió (`key`) y su nuevo valor. */
  public selectChange = output<{ key: FormlyFieldConfig['key']; value: unknown }>();

  constructor() {}



}
