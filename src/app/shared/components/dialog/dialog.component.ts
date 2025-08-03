import {Component, Inject, inject} from '@angular/core';
import {DIALOG_DATA, DialogRef} from "@angular/cdk/dialog";
import {faBars, faCheckSquare, faCheckToSlot, faClose, faTag, faUser} from "@fortawesome/free-solid-svg-icons";
import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import {faClock} from "@fortawesome/free-regular-svg-icons";
import {BtnComponent} from "../btn/btn.component";

type ListItem = {
  id: number;
  title: string;
}

@Component({
  selector: 'app-dialog',
  standalone: true,
  imports: [
      FaIconComponent,
      BtnComponent
  ],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss'
})
export class DialogComponent {

  private dialogRef: DialogRef<number> = inject(DialogRef);

  constructor(@Inject(DIALOG_DATA) public data: ListItem) { }

  closeDialog() {
    this.dialogRef.close(this.data.id);
  }

  protected readonly faClose = faClose;
  protected readonly faCheckToSlot = faCheckToSlot;
  protected readonly faBars = faBars;
  protected readonly faUser = faUser;
  protected readonly faTag = faTag;
  protected readonly faCheckSquare = faCheckSquare;
  protected readonly faClock = faClock;
}
