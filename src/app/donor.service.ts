import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DonorService {

  private donorInfo: any;

  constructor() {
    const data = localStorage.getItem("donor");
    if (data == undefined || data == null) {
      this.donorInfo = {
        isLogin: false,
        name: undefined,
        email: undefined
      };
    } else {
      this.donorInfo = JSON.parse(data);
    }
  }

  // Set donor info and save to localStorage
  public setDonorInfo(info: any) {
    this.donorInfo = info;
  }

  // Get donor info
  public getDonorInfo() {
    return this.donorInfo;
  }
}
