import {Component, inject, signal} from '@angular/core';
import {Router, RouterLink} from "@angular/router";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {AuthService} from "../../services/auth.service";
import {NgIf} from "@angular/common";

@Component({
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {


  private router: Router = inject(Router);
  private formBuilder: FormBuilder = inject(FormBuilder);
  private authService: AuthService = inject(AuthService);

  isValidEmail = signal(false);
  form: FormGroup = this.formBuilder.nonNullable.group({
    name: [{ value: '', disabled: false }, [Validators.required],],
    email: [{ value: '', disabled: false }, [Validators.email, Validators.required]],
    password: [{ value: '', disabled: false }, [Validators.minLength(6), Validators.required]],
    confirmPassword: [{ value: '', disabled: false }, [Validators.required]],
  });
  formUser: FormGroup = this.formBuilder.nonNullable.group({
    email: ['', [Validators.email, Validators.required]],
  });

  constructor() {}

  register(): void {
    if (this.form.valid) {
      const { name, email, password } = this.form.getRawValue();
      this.authService.registerAndLogin(name, email, password)
          .subscribe({
            next: () => this.router.navigate(['/boards']),
            error: (error) => console.warn(error)
          });
    } else {
      this.form.markAllAsTouched();
    }
  }

  validateEmail(): void {
    if (this.formUser.valid) {
      const { email } = this.formUser.getRawValue();
      this.authService.isAvailable(email).subscribe({
        next: (response) => {
          if (response) {
            this.isValidEmail.set(response as boolean);
            this.form.controls["email"].setValue(email);
          } else {
            this.router.navigate(['/login'], {
              queryParams: {email}
            })
          }
        },
        error: () => this.isValidEmail.set(false)
      });
    } else {
      this.formUser.markAllAsTouched();
    }
  }
}
