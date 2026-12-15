import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { RecetasRoutingModule } from './recetas-routing.module';
import { RecetasListaComponent } from './components/recetas-lista/recetas-lista.component';
import { RecetaDetalleComponent } from './components/receta-detalle/receta-detalle.component';
import { TextoMinimoDirective } from '../../shared/directives/texto-minimo.directive';

@NgModule({
  declarations: [RecetasListaComponent, RecetaDetalleComponent, TextoMinimoDirective],
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, RecetasRoutingModule],
  schemas: [NO_ERRORS_SCHEMA]
})
export class RecetasModule {}