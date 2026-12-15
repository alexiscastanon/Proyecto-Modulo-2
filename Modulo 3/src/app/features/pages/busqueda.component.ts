import { Component, OnInit } from '@angular/core';
import { RecetaApiService } from '../../core/services/receta-api.service';
import { FavoritosService } from '../../core/services/favoritos.service';
import { Receta } from '../../core/models/receta.model';
@Component({ selector: 'app-busqueda', templateUrl: './busqueda.component.html', styleUrls: ['./pages.css'] })
export class BusquedaComponent implements OnInit {
  texto = ''; recetas: Receta[] = []; cargando = false; error = '';
  constructor(private api: RecetaApiService, public favoritos: FavoritosService) {}
  ngOnInit() { this.buscar(); }
  buscar() {
    this.cargando = true; this.error = '';
    this.api.buscar(this.texto).subscribe({ next: data => { this.recetas = data; this.cargando = false; }, error: err => { this.error = 'No se pudo conectar con Express. Verifica la URL de Ngrok y que el servidor esté activo.'; this.cargando = false; } });
  }
  alternar(receta: Receta) { this.favoritos.alternar(receta); }
  esFavorita(id: number) { return this.favoritos.esFavorita(id); }
}
