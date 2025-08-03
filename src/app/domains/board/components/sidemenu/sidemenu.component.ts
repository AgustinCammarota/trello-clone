import {Component, signal} from '@angular/core';
import {CdkMenu, CdkMenuItem} from "@angular/cdk/menu";

import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import {faTrello} from "@fortawesome/free-brands-svg-icons";
import {IconDefinition} from "@fortawesome/fontawesome-svg-core";
import {
  faBorderAll,
  faBorderTopLeft,
  faChartLine, faGear,
  faHeart,
  faMinus,
  faPlus,
  faUsers
} from "@fortawesome/free-solid-svg-icons";
import {RouterLink, RouterLinkActive} from "@angular/router";
import {CdkAccordionModule} from "@angular/cdk/accordion";

type sideMenuOptions = {
  icon: IconDefinition,
  text: string,
  link: string
};

@Component({
  selector: 'app-sidemenu',
  standalone: true,
  imports: [
    CdkMenu,
    CdkMenuItem,
    FaIconComponent,
    RouterLink,
    RouterLinkActive,
    CdkAccordionModule
  ],
  templateUrl: './sidemenu.component.html',
  styleUrl: './sidemenu.component.scss'
})
export class SidemenuComponent {

  sideMenuOptions = signal<sideMenuOptions[]>([
    {
      icon: faTrello,
      text: 'Boards',
      link: '/boards'
    },
    {
      icon: faBorderTopLeft,
      text: 'Templates',
      link: '/templates'
    },
    {
      icon: faChartLine,
      text: 'Home',
      link: '/templates'
    }
  ]);

  protected readonly faPlus = faPlus;
  protected readonly faMinus = faMinus;
  protected readonly faTrello = faTrello;
  protected readonly faHeart = faHeart;
  protected readonly faBorderAll = faBorderAll;
  protected readonly faUsers = faUsers;
  protected readonly faGear = faGear;
}
