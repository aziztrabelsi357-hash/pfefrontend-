import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http'; // Add this

@Component({
  selector: 'app-signup',
  standalone: true, // Ensure standalone is explicitly declared
  imports: [CommonModule, FormsModule, HttpClientModule], // Add HttpClientModule
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  user = {
    username: '',
    password: '',
    email: ''
  };

  message = '';

  constructor(private router: Router, private http: HttpClient) {}

  focusedFields: Set<string> = new Set();
    private apiUrl = 'http://localhost:8080/api/users';

onSubmit() {
  this.signup(this.user).subscribe({
    
    next: (res) => {
      console.log ("848s4ds8d8ds4d4s8d8s4ds8d4",res);
      alert('✅ Signup successful! You can now log in.');
      this.message = String(res); // conversion explicite
      this.router.navigate(['/login']); // Optionally redirect
    },
    error: (err) => {

      console.log('Raw error:', err.error);

      // Display the backend error message from Spring (like "Email already exists")
      const errorMessage = err.error || 'Signup failed. Try again.';
      alert(`❌ ${errorMessage}`);
      this.message = errorMessage;
    }
  });
}

  signup(userData: any) {

    return this.http.post(`${this.apiUrl}/signup`, userData);
  }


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

  goToLogin() {
    this.router.navigate(['/login']);
  }
}