import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Station } from '../Model/stationtype';
import { firstValueFrom } from 'rxjs';

@Injectable({providedIn:'root'})
export class StationsService {
    constructor(private http:HttpClient){}
    api='http://localhost:3000/stations'
    getAll():Promise<Station[]>{
        return firstValueFrom(this.http.get<Station[]>(this.api))
    }
    getById(id:number):Promise<Station>{
        return firstValueFrom(this.http.get<Station>(`${this.api}/${id}`))
    }
    create(station:Station):Promise<Station>{
        return firstValueFrom(this.http.post<Station>(this.api,station))
    }
    update(station:Station):Promise<Station>{
        return firstValueFrom(this.http.put<Station>(`${this.api}/${station.id}`,station))
    }
    delete(id:number):Promise<Station>{
        return firstValueFrom(this.http.delete<Station>(`${this.api}/${id}`))
    }
}
