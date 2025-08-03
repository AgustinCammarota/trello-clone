import {Component, inject, OnDestroy, signal, WritableSignal} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import {FormBuilder, ReactiveFormsModule, Validators} from "@angular/forms";
import {NgIf} from "@angular/common";
import {Subscription} from "rxjs";
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-recovery',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule,
    NgIf,

  ],
  templateUrl: './recovery.component.html',
  styleUrl: './recovery.component.scss'
})
export class RecoveryComponent implements OnDestroy {

  private formBuilder: FormBuilder = inject(FormBuilder);
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  private authService: AuthService = inject(AuthService);
  private subscription$!: Subscription;

  token: WritableSignal<string> = signal('');
  form = this.formBuilder.nonNullable.group(
      {
        newPassword: ['', [Validators.minLength(6), Validators.required]],
        confirmPassword: ['', [Validators.required]],
      }
  );

  constructor() {
    this.subscription$ = this.activatedRoute.queryParamMap.subscribe(params => {
      const token = params.get('token');
      if (token) {
        this.token.set(token);
      } else {
        this.router.navigate(['/login']);
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription$.unsubscribe();
  }

  recovery(): void {
    if (this.form.valid) {
      const {newPassword} = this.form.getRawValue();
      this.authService.changedPassword(this.token(), newPassword)
          .subscribe(
              {
                next: () => {
                  this.router.navigate(['/login']);
                },
                error: (err) => console.warn(err)
              }
          );
    } else {
      this.form.markAllAsTouched();
    }
  };
}
