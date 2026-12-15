import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { Receta } from '../models/receta.model';

@Injectable({ providedIn: 'root' })
export class RecetaApiService {
  private readonly endpoint = `${API_CONFIG.baseUrl}/api/recetas`;
  constructor(private http: HttpClient) {}

  buscar(texto: string = ''): Observable<Receta[]> {
    let params = new HttpParams();
    if (texto.trim()) params = params.set('q', texto.trim());
    return this.http.get<Receta[]>(this.endpoint, { params });
  }
}
