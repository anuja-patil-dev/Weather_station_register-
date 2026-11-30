import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StationInformation } from './station-information';

describe('StationInformation', () => {
  let component: StationInformation;
  let fixture: ComponentFixture<StationInformation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationInformation],
    }).compileComponents();

    fixture = TestBed.createComponent(StationInformation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
