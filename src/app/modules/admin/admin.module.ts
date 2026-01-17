import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { UserManagementComponent } from './user-management/user-management.component';
import { AssetManagementComponent } from './asset-management/asset-management.component';
import { CategoriesManagementComponent } from './categories-management/categories-management.component';

const routes: Routes = [
  { path: 'dashboard', component: AdminDashboardComponent },
  { path: 'users', component: UserManagementComponent },
  { path: 'assets', component: AssetManagementComponent },
  { path: 'categories', component: CategoriesManagementComponent },
];

@NgModule({
  declarations: [
    AdminDashboardComponent,
    UserManagementComponent,
    AssetManagementComponent,
    CategoriesManagementComponent,
  ],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)],
})
export class AdminModule {}
