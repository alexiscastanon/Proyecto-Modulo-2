import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { BehaviorSubject } from 'rxjs';
const USER_KEY = 'recetario_nombre_usuario';
@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private nombreSubject = new BehaviorSubject<string>(ApplicationSettings.getString(USER_KEY, 'Invitado'));
  nombre$ = this.nombreSubject.asObservable();
  obtenerNombre(): string { return this.nombreSubject.value; }
  guardarNombre(nombre: string): void {
    const limpio = nombre.trim() || 'Invitado';
    ApplicationSettings.setString(USER_KEY, limpio);
    this.nombreSubject.next(limpio);
  }
}
