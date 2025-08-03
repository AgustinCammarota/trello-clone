import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import { BtnComponent } from '../../../../shared/components/btn/btn.component';
import {ActivatedRoute, Router, RouterLink} from "@angular/router";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import {AuthService} from "../../services/auth.service";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-login',
  standalone: true,
    imports: [
        BtnComponent,
        RouterLink,
        ReactiveFormsModule
    ],
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit, OnDestroy {

    formLogin!: FormGroup;
    private formBuilder: FormBuilder = inject(FormBuilder);
    private authService: AuthService = inject(AuthService);
    private router: Router = inject(Router);
    private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    private subscription$!: Subscription;

    ngOnInit(): void {
        this.formLogin = this.formBuilder.group({
           email: ['', [Validators.email, Validators.required]],
           password: ['', [Validators.minLength(6), Validators.maxLength(10), Validators.required]]
        });
        this.subscription$ = this.activatedRoute.queryParamMap.subscribe(params => {
            const email = params.get('email');
            if (email) {
                this.formLogin.controls['email'].setValue(email);
            }
        })
    }

    ngOnDestroy(): void {
        this.subscription$.unsubscribe();
    }

    async login() {
        const {email , password} = this.formLogin.value;
        this.authService.login(email, password).subscribe({
            next: () => this.router.navigate(['/boards']),
            error: (err) => console.log(err)
        });
    }
}
