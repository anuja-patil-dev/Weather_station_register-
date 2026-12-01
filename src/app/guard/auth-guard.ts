import { Injectable, Service } from '@angular/core';
import { Authservice } from '../services/authservice/authservice';
import { Router, UrlTree } from '@angular/router';


@Injectable({providedIn:'root'})
export class AuthGuard {
    constructor(private authservice:Authservice,private router:Router){}
    canActivate():boolean | UrlTree{
        return this.authservice.isLogin ?true: this.router.createUrlTree(['/login'])
    }
}
