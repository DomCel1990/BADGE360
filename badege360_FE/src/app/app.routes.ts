import { Routes } from '@angular/router';
import { Dashboard } from '../badege_app/pages/dashboard/dashboard';
import { FormTransaction } from '../badege_app/pages/form-transaction/form-transaction';

export const routes: Routes = [
    {
        path:"",
        pathMatch: "full",
        redirectTo: "dashboard"
    },
    {
        path: "dashboard",
        component: Dashboard
    },
    {
        path: 'transaction',
        component: FormTransaction
    }
];