import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydNavBarCustom } from './adyd-nav-bar-custom';

describe('AdydNavBarCustom', () => {
  let component: AdydNavBarCustom;
  let fixture: ComponentFixture<AdydNavBarCustom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydNavBarCustom],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydNavBarCustom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
