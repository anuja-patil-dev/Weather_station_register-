import { Component } from '@angular/core';
import { Authservice } from '../../services/authservice/authservice';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  constructor(private authService:Authservice,private router:Router){}
  save(){
    this.authService.isLogin=true
    this.router.navigate(['/stations'])
  }
}
