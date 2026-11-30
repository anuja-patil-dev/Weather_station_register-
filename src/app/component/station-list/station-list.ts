import { Component, OnInit,ChangeDetectorRef } from '@angular/core';
import { StationsService } from '../../service/stations-service';
import { Station } from '../../Model/stationtype';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [RouterLink,FormsModule],
  selector: 'app-station-list',
  styleUrl: './station-list.css',
  templateUrl: './station-list.html',
})
export class StationList implements OnInit {
  constructor(private data:StationsService,private cdr: ChangeDetectorRef){}
  search:string=''
  loading:Boolean=true
  list:Station[]=[]
  error:string=''
   async ngOnInit(){
    try{
       this.list=await this.data.getAll()
       this.loading=false
       this.cdr.markForCheck()
    }
    catch(error){
       this.loading=false;
       this.error='Could not load stations. Is the server running?'
    }
    finally{
      this.error=''
    }
  }
   
  get filterStation(){
    return this.list.filter(item=>
      item.name.toLowerCase().includes(this.search.toLowerCase())
    )
  }
   async deleteStation(id:string,name:string):Promise<void>{
    try{
      
    alert(`Delete ${name} ?`)
  await this.data.delete(Number(id));
  this.list=await this.data.getAll()
  this.cdr.markForCheck()
    }
    catch(error){
      this.error='Could not delete. Try again.'
    }
    finally{
      this.error=''
    }

  }
  
}
