import {Component, contentChildren, signal, EventEmitter, Output, output} from '@angular/core';
import {NgTemplateOutlet} from '@angular/common';
import {AdydTab} from './adyd-tab';

@Component({
  imports: [
    NgTemplateOutlet
  ],
  selector: 'adyd-nav-tab',
  styleUrl: './adyd-nav-tab.css',
  templateUrl: './adyd-nav-tab.html',
})
export class AdydNavTab {

  protected readonly tabs = contentChildren(AdydTab);
  public changeTab = output<number>();

  protected readonly activeTab = signal(0);

  protected selectTab(index: number): void {
    console.log(index);
    this.activeTab.set(index);
    this.changeTab.emit(index);
  }
}
