import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydChip } from './adyd-chip';

describe('AdydChip', () => {
  let component: AdydChip;
  let fixture: ComponentFixture<AdydChip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydChip],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydChip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
