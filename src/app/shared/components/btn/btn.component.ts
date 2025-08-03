import {Component, Input} from '@angular/core';
import {NgClass} from "@angular/common";

@Component({
  selector: 'app-btn',
  standalone: true,
  imports: [
      NgClass
  ],
  templateUrl: './btn.component.html',
  styles: ``
})
export class BtnComponent {

  @Input() type: 'submit' | 'button' | 'reset' = 'button';
  @Input() color: 'success' | 'primary' = 'primary';

}
