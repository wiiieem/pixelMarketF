import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { AssetListComponent } from './asset-list/asset-list.component';
import { AssetDetailComponent } from './asset-detail/asset-detail.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'marketplace', component: AssetListComponent },
  { path: 'asset/:id', component: AssetDetailComponent },
];

@NgModule({
  declarations: [HomeComponent, AssetListComponent, AssetDetailComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)],
})
export class MarketplaceModule {}
