import {Component, inject, OnInit, signal} from '@angular/core';
import {RouterOutlet} from "@angular/router";
import {NavbarComponent} from "../components/navbar/navbar.component";
import {SidemenuComponent} from "../components/sidemenu/sidemenu.component";
import {AuthService} from "../../login/services/auth.service";
import {User} from "../interfaces/user.interface";

@Component({
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    SidemenuComponent
  ],
  templateUrl: './board-layout.component.html',
  styles: ``
})
export class BoardLayoutComponent implements OnInit {

  private authService = inject(AuthService);
  user = signal<User | null>(null);

  ngOnInit(): void {
    this.authService.getProfile().subscribe(response => this.user.set(response));
  }
}
