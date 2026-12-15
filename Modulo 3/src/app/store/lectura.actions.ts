import { createAction, props } from '@ngrx/store';
import { Receta } from '../core/models/receta.model';
export const agregarALectura = createAction('[Favoritos] Leer ahora', props<{ receta: Receta }>());
export const quitarDeLectura = createAction('[Inicio] Quitar de lectura', props<{ id: number }>());
