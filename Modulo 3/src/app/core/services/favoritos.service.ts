import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { BehaviorSubject } from 'rxjs';
import { Receta } from '../models/receta.model';

const KEY = 'recetario_favoritos';
@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private subject = new BehaviorSubject<Receta[]>(this.leerGuardados());
  favoritos$ = this.subject.asObservable();
  private leerGuardados(): Receta[] {
    try { return JSON.parse(ApplicationSettings.getString(KEY, '[]')); }
    catch { return []; }
  }
  obtener(): Receta[] { return this.subject.value; }
  esFavorita(id: number): boolean { return this.subject.value.some(r => r.id === id); }
  alternar(receta: Receta): void {
    const actual = this.subject.value;
    const siguiente = actual.some(r => r.id === receta.id)
      ? actual.filter(r => r.id !== receta.id)
      : [...actual, receta];
    ApplicationSettings.setString(KEY, JSON.stringify(siguiente));
    this.subject.next(siguiente);
  }
}
