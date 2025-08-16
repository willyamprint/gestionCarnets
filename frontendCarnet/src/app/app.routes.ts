import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { CarnetComponent } from './carnet/carnet.component';
import { CarnetStoreComponent} from './carnet-store/carnet-store.component'
import { CarnetupdateComponent } from './carnetupdate/carnetupdate.component';
import { SubirfotoComponent } from './subirfoto/subirfoto.component';
import { CarnetitularComponent } from './carnetitular/carnetitular.component';
import { RegistrarComponent } from './registrar/registrar.component';
import { EscanerComponent } from './escaner/escaner.component';
import { ValidarfotoComponent } from './validarfoto/validarfoto.component';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch:'full'},
    {path: 'login', component: LoginComponent},
    {path: 'carnet', component: CarnetComponent},
    {path: 'carnetstore', component: CarnetStoreComponent},
    {path: 'carnetupdate/:id', component: CarnetupdateComponent},
    {path: 'subirfoto', component: SubirfotoComponent},
    {path: 'carnetitular/:id', component: CarnetitularComponent},
    {path: 'registrar', component: RegistrarComponent},
    {path: 'escaner', component: EscanerComponent},
    {path: 'validarfoto/:id', component: ValidarfotoComponent},
];
