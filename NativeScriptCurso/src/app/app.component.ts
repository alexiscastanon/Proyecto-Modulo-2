import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'ns-app',
  templateUrl: './app.component.html'
})
export class AppComponent {
  drawerOpen = false;

  constructor(private router: Router) {}

  abrirRecetas(): void {
    this.drawerOpen = false;
    this.router.navigate(['/recetas']);
  }

  abrirInicio(): void {
    this.drawerOpen = false;
    this.router.navigate(['/recetas']);
  }
}