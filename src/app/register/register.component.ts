import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  public msg: String = "";

  constructor(private http: HttpClient) { }

  public regist(
    nm: String,
    email: String,
    mobile: String,
    gender: String,
    bloodgrp: String,
    city: String,
    aadharno: String,
    password:String
  ) {
    // Prepare request body
    const donorData = {
      name: nm,
      email: email,
      mobile: mobile,
      gender: gender,
      bloodgrp: bloodgrp,
      city: city,
      aadharno: aadharno,
      password:password
    };

    // Send POST request to backend
    this.http.post("http://localhost:8080/donor/register", donorData)
      .subscribe((result: any) => {
        this.msg = result.msg; // backend should return a message field
      });
  }
}
