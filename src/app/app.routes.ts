import { Routes } from '@angular/router';
import { StationList } from './component/station-list/station-list';
import { StationForm } from './component/station-form/station-form';
import { StationInformation } from './component/station-information/station-information';
import { Login } from './component/login/login';
import { NotFound } from './component/not-found/not-found';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'stations',
        pathMatch:'full'
    },
    {
        path:'stations',
        component:StationList,
    },
    {
        path:'stations/new',
        component:StationForm
    },
    {
        path:'stations/:id',
        component:StationInformation
    },
    {
        path:'stations/:id/edit',
        component:StationForm
    },
    {
        path:'login',
        component:Login
    },
    {
        path:'**',
        component:NotFound
    }
];
