import {Component, inject, Input, OnInit, signal} from '@angular/core';
import {BtnComponent} from "../../../../shared/components/btn/btn.component";

import {OverlayModule} from "@angular/cdk/overlay";
import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import {faBell, faInfoCircle} from "@fortawesome/free-solid-svg-icons";
import {Router, RouterLink} from "@angular/router";
import {AuthService} from "../../../login/services/auth.service";
import {User} from "../../interfaces/user.interface";

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [
        BtnComponent,
        OverlayModule,
        FaIconComponent,
        RouterLink
    ],
    templateUrl: './navbar.component.html'
})
export class NavbarComponent {

    isOpen = signal<boolean>(false);
    @Input() user: User | null = null;
    private authService = inject(AuthService);
    private router = inject(Router);

    onUpdateOpen(): void {
        this.isOpen.update(values => !values);
    }

    logout(): void {
       this.authService.logout();
       this.router.navigate(['/login']);
    }

    protected readonly faBell = faBell;
    protected readonly faInfoCircle = faInfoCircle;
}
