import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({ selector: 'ns-app', templateUrl: './app.component.html' })
export class AppComponent {
  constructor(private router: Router) {}
  navegar(ruta: string): void { this.router.navigate([ruta]); }
}
