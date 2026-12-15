import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptModule, registerElement } from '@nativescript/angular';
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular';
import { HttpClientModule } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { lecturaReducer } from './store/lectura.reducer';
@NgModule({
  declarations: [AppComponent],
  imports: [NativeScriptModule, NativeScriptUISideDrawerModule, HttpClientModule, StoreModule.forRoot({ lectura: lecturaReducer }), AppRoutingModule],
  bootstrap: [AppComponent], schemas: [NO_ERRORS_SCHEMA]
})
export class AppModule {}
