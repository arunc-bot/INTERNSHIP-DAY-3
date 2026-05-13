import { Routes } from '@angular/router';
import { Contact } from './contact/contact';
import { District } from './district/district';
import { Home } from './home/home';
import { About } from './about/about';


export const routes: Routes = [
    {
        path:'', component : Home
    },

    {
        path:"district", component: District
    },

   {
        path:"contact", component : Contact
   },
   
   {
      path:"about" , component : About
       
   }
];
