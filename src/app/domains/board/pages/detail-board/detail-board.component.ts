import {Component, inject, Input, OnChanges, signal, SimpleChanges} from '@angular/core';
import {CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem} from '@angular/cdk/drag-drop';
import {Dialog, DialogModule} from "@angular/cdk/dialog";
import {DialogComponent} from "../../../../shared/components/dialog/dialog.component";

type ListItem = {
  id: number;
  title: string;
}

@Component({
  standalone: true,
  imports: [
    DragDropModule,
    DialogModule
  ],
  templateUrl: './detail-board.component.html',
  styleUrl: './detail-board.component.scss'
})
export class DetailBoardComponent implements OnChanges {

  @Input() id!: number;

  dialog: Dialog = inject(Dialog);

  allListItem = signal<ListItem[]>([
    {
     id: 1,
     title: 'Task 1'
    },
    {
      id: 2,
      title: 'Task 2'
    },
    {
      id: 3,
      title: 'Task 3'
    }
  ]);

  doingListItem = signal<ListItem[]>([]);

  doneListItem = signal<ListItem[]>([]);


  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
  }

  drop(event: CdkDragDrop<ListItem[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    }
  }

  openDialog(task: ListItem) {
    const dialogRef = this.dialog.open(DialogComponent, {
      minWidth: '300px',
      maxWidth: '40%',
      autoFocus: false,
      data: task
    });

    dialogRef.closed.subscribe(console.log);
  }
}
