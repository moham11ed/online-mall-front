import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StoreService, Store } from '../../Services/store-service';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './search-results.html',
  styleUrls: ['./search-results.css']
})
export class SearchResultsComponent implements OnInit {
  stores: Store[] = [];
  loading = false;
  error: string | null = null;
  query: string = '';

  constructor(private route: ActivatedRoute, private storeService: StoreService) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.query = params['q'] || '';
      if (this.query) {
        this.searchStores();
      }
    });
  }

  searchStores(): void {
    this.loading = true;
    this.error = null;
    this.storeService.searchStoresByKeyword(this.query).subscribe({
      next: (stores) => {
        this.stores = stores;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'No stores found or error occurred.';
        this.loading = false;
      }
    });
  }
}
