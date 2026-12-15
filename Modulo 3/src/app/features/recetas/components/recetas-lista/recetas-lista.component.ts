import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { isAndroid } from '@nativescript/core';
import { Dialogs } from '@nativescript/core';
import { Toasty } from '@triniwiz/nativescript-toasty';
import { Receta, RecetaService } from '../../../../core/services/receta.service';

@Component({
  selector: 'ns-recetas-lista',
  templateUrl: './recetas-lista.component.html',
  styleUrls: ['./recetas-lista.component.css']
})
export class RecetasListaComponent implements OnInit {
  recetas: Receta[] = [];
  termino = '';
  mensajePlataforma = 'Explora nuestras recetas';

  constructor(private recetaService: RecetaService, private routerExtensions: RouterExtensions) {}

  ngOnInit(): void {
    this.recetas = [...this.recetaService.obtenerTodas()];
    // Requisito de plataforma: esta asignación solo se ejecuta en Android.
    if (isAndroid) this.mensajePlataforma = 'Experiencia optimizada para Android';
  }

  get recetasFiltradas(): Receta[] {
    const filtro = this.termino.trim().toLocaleLowerCase();
    return this.recetas.filter(r =>
      r.nombre.toLocaleLowerCase().includes(filtro) || r.categoria.toLocaleLowerCase().includes(filtro)
    );
  }

  verDetalle(args: any): void {
    const receta = this.recetasFiltradas[args.index];
    if (receta) this.routerExtensions.navigate(['/recetas', receta.id]);
  }

  async cambiarCategoria(receta: Receta): Promise<void> {
    const opciones = ['Desayuno', 'Comida', 'Cena', 'Postre', 'Ligera'];
    const seleccion = await Dialogs.action({
      title: `Categoría de ${receta.nombre}`,
      message: 'Selecciona una categoría para esta receta',
      cancelButtonText: 'Cancelar',
      actions: opciones
    });
    if (seleccion && seleccion !== 'Cancelar') {
      this.recetaService.actualizarCategoria(receta.id, seleccion);
      this.recetas = [...this.recetaService.obtenerTodas()];
      new Toasty({ text: `Categoría actualizada: ${seleccion}` }).show();
    }
  }

  actualizarLista(args: any): void {
    const control = args.object;
    this.recetaService.agregarAleatoria();
    this.recetas = [...this.recetaService.obtenerTodas()];
    control.refreshing = false;
    new Toasty({ text: 'Lista actualizada con una nueva receta' }).show();
  }

  animarFavorito(args: any, receta: Receta): void {
    const vista = args.object;
    vista.animate({ rotate: 360, duration: 550 }).then(() => { vista.rotate = 0; });
    this.marcarFavorita(receta);
  }

  marcarFavorita(receta: Receta): void {
    receta.favorita = !receta.favorita;
    new Toasty({ text: receta.favorita ? 'Añadida a favoritos' : 'Quitada de favoritos' }).show();
  }
}
