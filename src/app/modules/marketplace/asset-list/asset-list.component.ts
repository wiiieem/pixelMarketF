import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../../core/services/mock-data.service';
import { CartService } from '../../../core/services/cart.service';
import { Asset } from '../../../core/models/asset.model';

@Component({
  selector: 'app-asset-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './asset-list.html',
  styleUrl: './asset-list.css',
})
export class AssetListComponent implements OnInit {
  allAssets: Asset[] = [];
  filteredAssets: Asset[] = [];
  paginatedAssets: Asset[] = [];
  loading = true;

  searchTerm = '';
  selectedEngine = '';
  selectedType = '';
  priceFilter = '';

  currentPage = 1;
  itemsPerPage = 9;
  totalPages = 1;

  constructor(private mockDataService: MockDataService, private cartService: CartService) {}

  ngOnInit() {
    this.mockDataService.getAssets().subscribe((assets) => {
      this.allAssets = assets.filter((a) => a.status === 'Validé');
      this.filteredAssets = [...this.allAssets];
      this.updatePagination();
      this.loading = false;
    });
  }

  applyFilters() {
    this.filteredAssets = this.allAssets.filter((asset) => {
      const matchesSearch =
        !this.searchTerm ||
        asset.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        asset.description.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesEngine = !this.selectedEngine || asset.engine === this.selectedEngine;
      const matchesType = !this.selectedType || asset.type === this.selectedType;

      let matchesPrice = true;
      if (this.priceFilter) {
        if (this.priceFilter === '0-20') matchesPrice = asset.price <= 20;
        else if (this.priceFilter === '20-50') matchesPrice = asset.price > 20 && asset.price <= 50;
        else if (this.priceFilter === '50+') matchesPrice = asset.price > 50;
      }

      return matchesSearch && matchesEngine && matchesType && matchesPrice;
    });

    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination() {
    this.totalPages = Math.ceil(this.filteredAssets.length / this.itemsPerPage);
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedAssets = this.filteredAssets.slice(start, end);
  }

  changePage(page: number) {
    this.currentPage = page;
    this.updatePagination();
  }

  addToCart(asset: Asset) {
    this.cartService.add(1, asset, 1);
    alert(`${asset.title} ajouté au panier!`);
  }
}
