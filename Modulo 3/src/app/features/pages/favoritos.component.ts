import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { FavoritosService } from '../../core/services/favoritos.service';
import { Receta } from '../../core/models/receta.model';
import { agregarALectura } from '../../store/lectura.actions';
@Component({ selector: 'app-favoritos', templateUrl: './favoritos.component.html', styleUrls: ['./pages.css'] })
export class FavoritosComponent {
  favoritos$ = this.favoritosService.favoritos$;
  constructor(private favoritosService: FavoritosService, private store: Store) {}
  leerAhora(receta: Receta) { this.store.dispatch(agregarALectura({ receta })); }
  quitar(receta: Receta) { this.favoritosService.alternar(receta); }
}
