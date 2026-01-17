import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { ProfileComponent } from './profile/profile.component';
import { PurchasesComponent } from './purchases/purchases.component';
import { ReviewsComponent } from './reviews/reviews.component';

const routes: Routes = [
  { path: 'profile', component: ProfileComponent },
  { path: 'purchases', component: PurchasesComponent },
  { path: 'reviews', component: ReviewsComponent },
];

@NgModule({
  declarations: [ProfileComponent, PurchasesComponent, ReviewsComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
  ],
})
export class UserModule {}
