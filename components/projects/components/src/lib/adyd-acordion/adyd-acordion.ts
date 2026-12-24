import {Component, input, output, signal} from '@angular/core';

@Component({
  imports: [],
  selector: 'adyd-acordion',
  styleUrl: './adyd-acordion.css',
  templateUrl: './adyd-acordion.html',
})
export class AdydAcordion {

  public name = input.required<string>();
  public title = input.required<string>();

  // Estado local del acordion: pasa a active al hacer click
  protected readonly active = signal<boolean>(true);

  protected toggleActive(): void {
    this.active.update(value => !value);
  }
}
