import { Component } from '@angular/core';
import {BoardComponent} from "../../components/board/board.component";

@Component({
  standalone: true,
    imports: [
        BoardComponent
    ],
  templateUrl: './boards.component.html',
  styles: ``
})
export class BoardsComponent {

}
