import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../../core/services/mock-data.service';
import { Asset } from '../../../core/models/asset.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  popularAssets: Asset[] = [];
  newAssets: Asset[] = [];

  constructor(private mockDataService: MockDataService) {}

  ngOnInit() {
    this.mockDataService.getAssets().subscribe((assets) => {
      // Assets populaires = triés par ventes
      this.popularAssets = [...assets]
        .filter((a) => a.sales && a.sales > 0)
        .sort((a, b) => (b.sales || 0) - (a.sales || 0))
        .slice(0, 4);

      // Nouveautés = triés par date
      this.newAssets = [...assets]
        .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0))
        .slice(0, 4);
    });
  }
}
