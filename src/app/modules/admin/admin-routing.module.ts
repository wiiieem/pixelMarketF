import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard';
import { UserManagementComponent } from './user-management/user-management';
import { AssetManagementComponent } from './asset-management/asset-management';
import { CategoriesManagementComponent } from './categories-management/categories-management';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: AdminDashboardComponent },
  { path: 'users', component: UserManagementComponent },
  { path: 'assets', component: AssetManagementComponent },
  { path: 'categories', component: CategoriesManagementComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
