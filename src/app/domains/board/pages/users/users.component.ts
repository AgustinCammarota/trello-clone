import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import {CdkTableModule} from "@angular/cdk/table";
import {NgClass} from "@angular/common";
import {UsersService} from "../../../login/services/users.service";
import {Subscription} from "rxjs";
import {User} from "../../interfaces/user.interface";

@Component({
  standalone: true,
  imports: [
    CdkTableModule,
    NgClass,
  ],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements OnInit, OnDestroy {

  private usersService = inject(UsersService);
  private subscription: Subscription | null = null;

  dataSource: User[] = [];
  columns: string[] = ['id', 'avatar', 'name', 'email'];

  constructor() {};

  ngOnInit(): void {
    this.subscription = this.usersService.getUsers().subscribe(resp => {
      this.dataSource = resp;
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
