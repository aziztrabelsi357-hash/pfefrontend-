import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [CommonModule, FormsModule, HttpClientModule],
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
    user = {
    username: '',
    password: '',
    email: ''
  };
email: string = '';     // ✅ Declare email property
  password: string = '';  // ✅ Declare password property

  focusedFields: Set<string> = new Set();

  constructor(private router: Router, private http: HttpClient) {} // ✅ Inject HttpClient

  onFocus(fieldName: string) {
    this.focusedFields.add(fieldName);
  }

  onBlur(fieldName: string, value: string | null) {
    if (!value) {
      this.focusedFields.delete(fieldName);
    }
  }

  isFocused(fieldName: string): boolean {
    return this.focusedFields.has(fieldName);
  }
onSubmit() {
  const loginData = {
    email:this.user.email,
    password: this.user.password
  };

  this.login(loginData).subscribe({
    next: (res: any) => {
      console.log('Login successful:', res);
      alert('✅ Login successful!');
      this.router.navigate(['/dashboard']);

      // Optionally store user info or redirect
      // localStorage.setItem('user', JSON.stringify(res));
      // this.router.navigate(['/dashboard']);
    },
    error: (err) => {
      console.log('Raw error:', err.error);
      const errorMessage = err.error?.error || 'Login failed. Try again.';
      alert(`❌ ${errorMessage}`);
    }
  });
}

login(loginData: any) {
  console.log ("hsqhsbqwbshqwbhsqwhjsbqhsbhqwbshqwbhshqsbhwqhsbqwhbsqwbhbhwq", loginData);
  return this.http.post('http://localhost:8080/api/users/login', loginData);
}

  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
