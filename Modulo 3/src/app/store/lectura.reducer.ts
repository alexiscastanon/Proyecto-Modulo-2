import { createReducer, on } from '@ngrx/store';
import { Receta } from '../core/models/receta.model';
import { agregarALectura, quitarDeLectura } from './lectura.actions';
export interface LecturaState { elementos: Receta[]; }
export const initialLecturaState: LecturaState = { elementos: [] };
export const lecturaReducer = createReducer(
  initialLecturaState,
  on(agregarALectura, (state, { receta }) => state.elementos.some(r => r.id === receta.id)
    ? state : { ...state, elementos: [...state.elementos, receta] }),
  on(quitarDeLectura, (state, { id }) => ({ ...state, elementos: state.elementos.filter(r => r.id !== id) }))
);
