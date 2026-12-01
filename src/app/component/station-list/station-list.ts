import { Component, OnInit,ChangeDetectorRef, OnDestroy } from '@angular/core';
import { StationsService } from '../../service/stations-service';
import { Station } from '../../Model/stationtype';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { interval, map, Subject, takeUntil, tap } from 'rxjs';
import { tick } from '@angular/core/testing';
@Component({
  imports: [RouterLink,FormsModule],
  selector: 'app-station-list',
  styleUrl: './station-list.css',
  templateUrl: './station-list.html',
})
export class StationList implements OnInit,OnDestroy {
  constructor(private data:StationsService,private cdr: ChangeDetectorRef){}
  search:string=''
  loading:Boolean=true
  secondAgo:Number=0
  counterStarted:boolean=false
  private destroy$=new Subject<void>()
  list:Station[]=[]
  error:string=''
  deleteError:string=''
   async ngOnInit(){
    try{
       this.list=await this.data.getAll()
       this.loading=false
       this.startCounter()
       this.cdr.markForCheck()
    }
    catch(error){
       this.loading=false;
       this.error='Could not load stations. Is the server running?'
    }
    finally{
      this.loading=false
    }
  }

  private startCounter(){
    this.secondAgo=0
    this.counterStarted=true
    interval(1000).pipe(
      tap((tick)=>console.log(tick)),
      map((tick)=>tick+1),
      takeUntil(this.destroy$)
    ).subscribe(second => {
    this.secondAgo = second;
    this.cdr.markForCheck();
  });
  }
  ngOnDestroy(): void {
    this.destroy$.next()
    this.destroy$.complete()
  }
   
  get filterStation(){
    return this.list.filter(item=>
      item.name.toLowerCase().includes(this.search.toLowerCase())
    )
  }
   async deleteStation(id:string,name:string):Promise<void>{
    try{
      if(!confirm(`delete ${name} ?`)){
        return
      }
 this.deleteError=''
  await this.data.delete(Number(id));
  this.list=this.list.filter((item)=>item.id !== id)
  this.cdr.markForCheck()
    }
    catch(error){
      this.deleteError='Could not delete. Try again.'
    }
    

  }
  
}
