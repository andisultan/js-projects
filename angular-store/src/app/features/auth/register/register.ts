import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

interface RegisterResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  templateUrl: './register.html',
})
export class Register {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private router = inject(Router);

  loading = signal(false);
  errorMsg = signal('');
  successMsg = signal('');

  registerForm = this.fb.nonNullable.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMsg.set('');
    this.successMsg.set('');

    const payload = this.registerForm.getRawValue();

    this.http
      .post<RegisterResponse>('https://dummyjson.com/users/add', payload)
      .subscribe({
        next: (response) => {
          this.loading.set(false);
          this.successMsg.set(
            `Registrasi berhasil! Selamat datang, ${response.firstName}.`
          );
          this.registerForm.reset();

          // Redirect to login page after registration
          this.router.navigate(['/login']);
        },
        error: (error) => {
          this.loading.set(false);
          this.errorMsg.set(
            error.error?.message || 'Registrasi gagal. Silakan coba lagi.'
          );
        },
      });
  }
}
