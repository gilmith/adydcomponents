import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydSidePanel } from './adyd-side-panel';

describe('AdydSidePanel', () => {
  let component: AdydSidePanel;
  let fixture: ComponentFixture<AdydSidePanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydSidePanel],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydSidePanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
