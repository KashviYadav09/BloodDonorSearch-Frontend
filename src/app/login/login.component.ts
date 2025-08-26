import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { UserService } from '../user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  
  public msg:String="";
  constructor(private http:HttpClient,private userSer:UserService,private router:Router){}

  public login(email:String,pass:String)
  {
     this.http.post("http://localhost:8080/donor/login",{email:email,password:pass}).subscribe((result:any)=>{

      if(result.status)
      {
        //angular me bean constructor me hi inject hoti h 
        //... three dot represent the spread in js
        this.userSer.setUserInfo({isLogin:true,...result.data});
        this.msg=result.msg;
        this.router.navigateByUrl("/customer");
      }
      else{
       this.msg=result.msg;
      }

    });
  }

}
