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

  constructor() {
  }

}
