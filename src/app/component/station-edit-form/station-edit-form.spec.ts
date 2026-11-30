import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StationEditForm } from './station-edit-form';

describe('StationEditForm', () => {
  let component: StationEditForm;
  let fixture: ComponentFixture<StationEditForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StationEditForm],
    }).compileComponents();

    fixture = TestBed.createComponent(StationEditForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
