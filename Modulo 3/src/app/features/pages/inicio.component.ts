import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Receta } from '../../core/models/receta.model';
import { quitarDeLectura } from '../../store/lectura.actions';
import { selectElementosLectura } from '../../store/lectura.selectors';
import { UsuarioService } from '../../core/services/usuario.service';
@Component({ selector: 'app-inicio', templateUrl: './inicio.component.html', styleUrls: ['./pages.css'] })
export class InicioComponent {
  elementos$: Observable<Receta[]> = this.store.select(selectElementosLectura);
  nombre = this.usuario.obtenerNombre();
  constructor(private store: Store, private usuario: UsuarioService) { this.usuario.nombre$.subscribe(n => this.nombre = n); }
  quitar(id: number) { this.store.dispatch(quitarDeLectura({ id })); }
}
