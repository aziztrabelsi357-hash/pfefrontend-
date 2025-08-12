import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HttpHandler } from '@angular/common/http';
@Injectable({
  providedIn: 'root' , 
  
})
export class UserService {
  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  getAllUsers() {
    return this.http.get<any[]>(this.apiUrl);
  }

  createUser(user: any) {
    return this.http.post(this.apiUrl, user);
  }

  getUser(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  signup(userData: any) {
    return this.http.post(`${this.apiUrl}/signup`, userData);
  }
}
