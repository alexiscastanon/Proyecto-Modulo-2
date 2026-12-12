import { Injectable } from '@angular/core';

export interface Receta {
  id: number;
  nombre: string;
  categoria: string;
  tiempo: string;
  descripcion: string;
  ingredientes: string[];
  favorita?: boolean;
}

@Injectable({ providedIn: 'root' })
export class RecetaService {
  private readonly recetas: Receta[] = [
    {
      id: 1, nombre: 'Arroz con verduras', categoria: 'Comida', tiempo: '25 min',
      descripcion: 'Una opción sencilla, colorida y fácil de preparar.',
      ingredientes: ['1 taza de arroz', 'Zanahoria', 'Calabacita', 'Agua', 'Sal']
    },
    {
      id: 2, nombre: 'Ensalada de atún', categoria: 'Ligera', tiempo: '10 min',
      descripcion: 'Ensalada fresca con atún y vegetales.',
      ingredientes: ['1 lata de atún', 'Lechuga', 'Jitomate', 'Pepino', 'Limón']
    },
    {
      id: 3, nombre: 'Hotcakes de avena', categoria: 'Desayuno', tiempo: '15 min',
      descripcion: 'Hotcakes caseros ideales para el desayuno.',
      ingredientes: ['1 taza de avena', '1 huevo', '1 plátano', 'Canela']
    },
    {
      id: 4, nombre: 'Pasta cremosa', categoria: 'Comida', tiempo: '20 min',
      descripcion: 'Pasta rápida con una salsa cremosa.',
      ingredientes: ['Pasta', 'Leche', 'Queso', 'Ajo', 'Pimienta']
    }
  ];

  obtenerTodas(): Receta[] {
    return this.recetas;
  }

  obtenerPorId(id: number): Receta | undefined {
    return this.recetas.find((receta) => receta.id === id);
  }

  actualizarCategoria(id: number, categoria: string): void {
    const receta = this.obtenerPorId(id);
    if (receta) receta.categoria = categoria;
  }

  agregarAleatoria(): void {
    const nuevas: Omit<Receta, 'id'>[] = [
      { nombre: 'Tostadas de aguacate', categoria: 'Desayuno', tiempo: '12 min', descripcion: 'Tostadas crujientes con aguacate y limón.', ingredientes: ['Pan tostado', 'Aguacate', 'Limón', 'Sal'] },
      { nombre: 'Bowl de pollo', categoria: 'Comida', tiempo: '30 min', descripcion: 'Un bowl completo con pollo, arroz y verduras.', ingredientes: ['Pechuga de pollo', 'Arroz', 'Zanahoria', 'Brócoli'] },
      { nombre: 'Yogur con fruta', categoria: 'Ligera', tiempo: '5 min', descripcion: 'Una opción fresca para cualquier momento.', ingredientes: ['Yogur natural', 'Fresas', 'Plátano', 'Granola'] },
      { nombre: 'Quesadillas de champiñón', categoria: 'Cena', tiempo: '18 min', descripcion: 'Quesadillas calientes rellenas de champiñones.', ingredientes: ['Tortillas', 'Champiñones', 'Queso', 'Epazote'] }
    ];
    const nueva = nuevas[Math.floor(Math.random() * nuevas.length)];
    const id = Math.max(...this.recetas.map(r => r.id)) + 1;
    this.recetas.unshift({ ...nueva, id, favorita: false });
  }
}