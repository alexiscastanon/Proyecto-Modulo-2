import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';

const routes: Routes = [
  { path: '', redirectTo: '/recetas', pathMatch: 'full' },
  {
    path: 'recetas',
    loadChildren: () =>
      import('./features/recetas/recetas.module').then((m) => m.RecetasModule)
  },
  { path: '**', redirectTo: '/recetas' }
];

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule]
})
export class AppRoutingModule {}