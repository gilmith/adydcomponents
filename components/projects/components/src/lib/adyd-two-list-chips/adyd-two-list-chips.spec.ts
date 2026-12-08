import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydTwoListChips } from './adyd-two-list-chips';

describe('AdydTwoListChips', () => {
  let component: AdydTwoListChips;
  let fixture: ComponentFixture<AdydTwoListChips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydTwoListChips],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydTwoListChips);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
