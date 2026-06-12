import { Routes } from '@angular/router';
import { CustomerLayoutComponent } from './layouts/customer-layout/customer-layout';
import { AgentLayout } from './layouts/agent-layout/agent-layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';

export const routes: Routes = [

  {
    path: 'customer',
    component: CustomerLayoutComponent
  },

  {
    path: 'agent',
    component: AgentLayout
  },
  {
    path : 'admin',
    component : AdminLayout
  }
  

];