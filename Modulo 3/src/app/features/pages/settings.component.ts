import { Component } from '@angular/core';
import { UsuarioService } from '../../core/services/usuario.service';
@Component({ selector: 'app-settings', templateUrl: './settings.component.html', styleUrls: ['./pages.css'] })
export class SettingsComponent {
  nombre = '';
  mensaje = '';
  constructor(private usuario: UsuarioService) { this.nombre = usuario.obtenerNombre(); }
  guardar() { this.usuario.guardarNombre(this.nombre); this.nombre = this.usuario.obtenerNombre(); this.mensaje = 'Nombre guardado correctamente.'; }
}
