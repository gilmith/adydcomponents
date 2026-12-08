import {Component, effect, input, signal} from '@angular/core';
import {AdydChipItem} from "../model/adyd-chip-item";

class RaceAndRaceCampaign {
}

@Component({
  imports: [],
  selector: 'lib-adyd-two-list-chips',
  styleUrl: './adyd-two-list-chips.css',
  templateUrl: './adyd-two-list-chips.html',
})
export class AdydTwoListChips {
  public allChips = signal<AdydChipItem[]>([]);
  public raceChips = signal<AdydChipItem[]>([]);
  public raceData = input.required<RaceAndRaceCampaign|null>();
  private allItemsBck?: RaceModel[];

  constructor() {
    effect(() => {
      const data = this.raceData();
      if (data !== null) {
        this.allItemsBck = data.all;
        this.raceItemsBck = data.raceByCampaignId;
        const filteredAll = this.diff(data.all, data.raceByCampaignId.races)
        this.allChips.set(this.toChip(filteredAll, false));
        this.raceChips.set(this.toChip(data.raceByCampaignId.races, true))
      }
    });
  }

  private diff(all: RaceModel[], races: RaceModel[]) : RaceModel[] {
    const raceIdsSet = new Set(races.map(r => r.id));
    return all.filter(race => !raceIdsSet.has(race.id));
  }

  private toChip(raceList: RaceModel[], direction: boolean) : AdydChipItem[] {
    const adydChips: AdydChipItem[] = [];
    raceList.forEach(race => {
      const adydChip : AdydChipItem = {
        direction: direction, id: race.id, label: race.name, lastModificationDate: race.lastUpdate
      }
      adydChips.push(adydChip);
    });
    return adydChips;
  }


  protected alterList($event: AdydChipItem) {
    if ($event.direction) {
      this.raceChips.update((current) => [...current, $event] );
      this.allChips.update((current) => current.filter(race => race.id !== $event.id) );
    } else {
      this.allChips.update((current) => [...current, $event]);
      this.raceChips.update((current) => current.filter(race => race.id !== $event.id));
    }

  }


}
