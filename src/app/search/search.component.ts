import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { DonorService } from '../donor.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
   city: string = '';
  gender: string = '';
  bloodgrp: string = ''; 
  public donorlist:any="";
  public msg:any="";


  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  constructor(private donorService: DonorService,private http:HttpClient) {}

  

  public searchDonor(myform:any)
  {
    const token=this.donorService.getDonorInfo().token;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    this.http.post("http://localhost:8080/main/search",myform.value,{headers}).subscribe((result:any)=>{
      if(result.status)
        this.donorlist=result.data;
        this.msg=result.msg;
    })
  }
}
