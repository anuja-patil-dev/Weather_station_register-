import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { StationsService } from '../../service/stations-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Station } from '../../Model/stationtype';

@Component({
  imports: [RouterLink],
  selector: 'app-station-information',
  styleUrl: './station-information.css',
  templateUrl: './station-information.html',
})
export class StationInformation implements OnInit {
  constructor(private data:StationsService,private route:ActivatedRoute,private cdr:ChangeDetectorRef){}
  id:number | null =null
  StationInfo:Station | null =null
  error:string=''
 async ngOnInit(){
   try{
    this.id=Number(this.route.snapshot.paramMap.get('id'));
   this.StationInfo=await this.data.getById(this.id)
   this.cdr.markForCheck()
   }
   catch(error){
   this.error='Station not found'
   }
   finally{
    this.error=''
   }
 
}

}
