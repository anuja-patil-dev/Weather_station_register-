import { ChangeDetectorRef, Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StationsService } from '../../service/stations-service';

@Component({
  imports: [ReactiveFormsModule,RouterLink],
  selector: 'app-station-form',
  styleUrl: './station-form.css',
  templateUrl: './station-form.html',
})
export class StationForm {
    form: FormGroup;
  editMode = false;
  stationId = 0;
  loading = false;
  loadError = '';
  saving = false;
  saveError = '';
 
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private stationsService: StationsService,
    private cdr:ChangeDetectorRef
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      altitude: [null, [Validators.required, Validators.min(0)]],
      contact: this.fb.group({
        name: ['', Validators.required],
        email: ['', Validators.email],
      }),
      sensors: this.fb.array([]),
    });
  }
 
 
  get name(): FormControl { return this.form.get('name')as FormControl; }
  get altitude(): FormControl { return this.form.get('altitude') as FormControl; }
  get contact(): FormGroup { return this.form.get('contact') as FormGroup; }
  get sensors(): FormArray { return this.form.get('sensors') as FormArray; }
 
  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      return; 
    }
    this.editMode = true;
    this.stationId = Number(id);
    this.loading = true;
    try {
      const station = await this.stationsService.getById(this.stationId);
      this.sensors.clear();                                  
      station.sensors.forEach(() => this.addSensor());       
      this.form.patchValue(station);                          
      this.name.disable();   
      this.cdr.markForCheck()                                 
    } catch {
      this.loadError = 'Station not found.';
    } finally {
      this.loading = false;
    }
  }
 
  addSensor() {
    this.sensors.push(this.fb.control('', Validators.required));
  }
 
  removeSensor(index: number) {
    this.sensors.removeAt(index);
  }
  back(){
    this.router.navigate(['/stations'])
  }
 
  async save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.saveError = '';
    try {
      const value = this.form.getRawValue(); 
      if (this.editMode) {
        await this.stationsService.update({ ...value, id: this.stationId });
        this.cdr.markForCheck()
      } else {
        await this.stationsService.create(value);
        this.cdr.markForCheck()
      }
      await this.router.navigate(['/stations']);
    } catch {
      this.saveError = 'Could not save. Try again.';
    } finally {
      this.saving = false;
    }
  }
}

