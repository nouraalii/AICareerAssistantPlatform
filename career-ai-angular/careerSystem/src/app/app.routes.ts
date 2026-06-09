import { Routes } from '@angular/router';

export const routes: Routes = [
    {path:'auth' , loadComponent: ()=> import('./layouts/auth/auth').then(c=>c.Auth),
        children:[
            // {path:'login', loadComponent: ()=> import('./layouts/auth/login/login').then(c=>c.Login)},
            // {path:'register', loadComponent: ()=> import('./layouts/auth/register/register').then(c=>c.Register)}
        ]
    },
    {path:'app', loadComponent: ()=> import('./layouts/main/main').then(c=>c.Main),
        children:[
            // {path:'home', loadComponent: ()=> import('./layouts/main/home/home').then(c=>c.Home)},
        ],
    },
    {path:'',redirectTo:'app' , pathMatch:'full'}

];
