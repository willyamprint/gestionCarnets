import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../services/login.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-menu',
  imports: [CommonModule],
  providers:[LoginService],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {

  // token : string | null = null;
  // rol : string | null = null;

  get token(): string | null {
    return localStorage.getItem('token');
  }

  get rol(): string | null {
    return localStorage.getItem('rol');
  }
  constructor(private router: Router, private loginService: LoginService){ }

  // ngOnInit():void{
  //   if(this.token == null){
  //     this.token = localStorage.getItem('token');
  //     this.rol = localStorage.getItem('rol')
  //   }
  // }

  logout():void{

    localStorage.clear();
    this.router.navigate(['/login']).then(()=>{
      window.location.reload();
    });
  }

}
