import {Component, input, output} from '@angular/core';
import {AdydChipItem} from "../model/adyd-chip-item";
import {AdydTooltipDirective} from "../directives/adyd-tooltip-directive";

@Component({
  imports: [AdydTooltipDirective],
  selector: 'adyd-chip',
  styleUrl: './adyd-chip.css',
  templateUrl: './adyd-chip.html',
})
export class AdydChip {
  public adydChipItemInputSignal = input.required<AdydChipItem>();
  public outputSignal = output<AdydChipItem>();

  private readonly dateFormatter = new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  public buildLastModificationTooltip(item: AdydChipItem): string {
    if (item.lastModificationDate) {
      const dateStr = this.dateFormatter.format(new Date(item.lastModificationDate));
      return `Ultima modificacion: ${dateStr}`;
    }
    return 'Ultima modificacion: N/A';
  }

  public move(adydChipItemInputSignal: AdydChipItem) {
    let changeDirection = adydChipItemInputSignal;
    changeDirection.direction = !changeDirection.direction;
    this.outputSignal.emit(changeDirection);
  }
}
