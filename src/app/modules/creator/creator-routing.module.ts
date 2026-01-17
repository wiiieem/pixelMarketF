import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreatorDashboardComponent } from './creator-dashboard/creator-dashboard';
import { MyAssetsComponent } from './my-assets/my-assets';
import { UploadAssetComponent } from './upload-asset/upload-asset';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: CreatorDashboardComponent },
  { path: 'my-assets', component: MyAssetsComponent },
  { path: 'upload', component: UploadAssetComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CreatorRoutingModule {}
