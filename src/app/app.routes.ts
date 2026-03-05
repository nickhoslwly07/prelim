import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { MainLayout } from './layout/main-layout/main-layout';
import { ProductsList } from './pages/products/products-list/products-list';
import { MyOrder } from './pages/orders/my-order/my-order';
import { OrderHistory } from './pages/orders/order-history/order-history';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'products',
        pathMatch: 'full',
      },
      {
        path: 'products',
        component: ProductsList,
      },
      {
        path: 'my-order',
        component: MyOrder,
      },
      {
        path: 'order-history',
        component: OrderHistory,
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'products',
  },
];
