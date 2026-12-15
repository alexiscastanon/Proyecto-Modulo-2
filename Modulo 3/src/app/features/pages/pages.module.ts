import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { PagesRoutingModule } from './pages-routing.module';
import { InicioComponent } from './inicio.component';
import { BusquedaComponent } from './busqueda.component';
import { FavoritosComponent } from './favoritos.component';
import { SettingsComponent } from './settings.component';
@NgModule({ declarations: [InicioComponent, BusquedaComponent, FavoritosComponent, SettingsComponent], imports: [NativeScriptCommonModule, NativeScriptFormsModule, PagesRoutingModule], schemas: [NO_ERRORS_SCHEMA] })
export class PagesModule {}
