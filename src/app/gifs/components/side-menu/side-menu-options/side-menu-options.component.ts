import { Component } from '@angular/core';

interface MenuOption {
  label: string;
  icon: string;
  route: string;
  subLabel?: string;
}

@Component({
  selector: 'gifs-side-menu-options',
  imports: [],
  templateUrl: './side-menu-options.component.html',
})
export class SideMenuOptionsComponent {
  menuOptions: MenuOption[] = [
    {
      label: 'Trending',
      icon: 'fa-solid fa-chart-line',
      route: '/dashboard/trending',
      subLabel: 'Gif Populares',
    },
    {
      label: 'Buscador',
      icon: 'fa-solid fa-magnifying-glass',
      route: '/dashboard/search',
      subLabel: 'Buscar gifs',
    },
  ];
}
