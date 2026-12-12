import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { RecetasListaComponent } from './components/recetas-lista/recetas-lista.component';
import { RecetaDetalleComponent } from './components/receta-detalle/receta-detalle.component';

const routes: Routes = [
  { path: '', component: RecetasListaComponent },
  { path: ':id', component: RecetaDetalleComponent }
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule]
})
export class RecetasRoutingModule {}