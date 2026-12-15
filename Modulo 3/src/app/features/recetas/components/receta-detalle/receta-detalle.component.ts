import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { Receta, RecetaService } from '../../../../core/services/receta.service';

@Component({
  selector: 'ns-receta-detalle',
  templateUrl: './receta-detalle.component.html',
  styleUrls: ['./receta-detalle.component.css']
})
export class RecetaDetalleComponent implements OnInit {
  receta?: Receta;
  constructor(private route: ActivatedRoute, private recetas: RecetaService, private routerExtensions: RouterExtensions) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.receta = this.recetas.obtenerPorId(id);
  }
  volver(): void { this.routerExtensions.back(); }
}
