import { Routes } from '@angular/router';
import { Home } from "./features/home/home";
import { About } from './features/about/about';
import { Contact } from './features/contact/contact';
import { Menu } from './features/menu/menu';
import { Reservations } from './features/reservations/reservations';
import { Cart } from './features/cart/cart';
import { Checkout } from './features/checkout/checkout';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/home',
        pathMatch: 'full',
    },  
    {
        path: 'home',
        component:Home,
    },
    {
        path: 'about',
        component: About,
    },
    {
        path: 'contact',
        component: Contact,
    },
    {
        path: 'menu',
        component: Menu,
    },
    {
        path: 'reservations',
        component: Reservations,
    },
    {
        path: 'cart',
        component: Cart,
    },
    {
        path: 'checkout',
        component: Checkout,
    }   
];
