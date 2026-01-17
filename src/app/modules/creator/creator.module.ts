import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { UploadAssetComponent } from './upload-asset/upload-asset.component';
import { MyAssetsComponent } from './my-assets/my-assets.component';

const routes: Routes = [
  { path: 'upload', component: UploadAssetComponent },
  { path: 'my-assets', component: MyAssetsComponent },
];

@NgModule({
  declarations: [UploadAssetComponent, MyAssetsComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
  ],
})
export class CreatorModule {}
