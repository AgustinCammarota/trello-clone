import {Component, inject, signal} from '@angular/core';
import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import {faClock} from "@fortawesome/free-regular-svg-icons";
import {Router} from "@angular/router";

type Board = {
  id: number;
  name: string;
  color: string;
}

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [
    FaIconComponent
  ],
  templateUrl: './board.component.html',
  styleUrl: './board.component.scss'
})
export class BoardComponent {

  protected readonly faClock = faClock;

  router: Router = inject(Router);

  boardList = signal<Board[]>([
    {
      id: Math.round(Math.random() * 100),
      name: 'Board 1',
      color: 'bg-sky-700'
    },
    {
      id: Math.round(Math.random() * 100),
      name: 'Board 2',
      color: 'bg-yellow-700'
    },
    {
      id: Math.round(Math.random() * 100),
      name: 'Board 3',
      color: 'bg-violet-700'
    }
  ]);

  async navigateToBoard(board: Board) {
    await this.router.navigate(['board', board.id]);
  }
}
