// ...existing code...
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CartService } from '../../Services/cart-service';
import { AuthService } from '../../Services/auth';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf, FormsModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css'
})
export class NavBar implements OnInit, OnDestroy {
  searchTerm: string = '';
  isCollapsed = true;
  dropdownOpen = false;
  cartItemCount = 0;
  private cartSubscription!: Subscription;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {}

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  logout(): void {
    this.authService.logout();
    window.location.reload();
  }

  onSearchSubmit(event: Event): void {
    event.preventDefault();
    const query = this.searchTerm.trim();
    if (query) {
      this.router.navigate(['/search'], { queryParams: { q: query } });
      this.searchTerm = '';
    }
  }

  ngOnInit(): void {
    this.updateCartCount();
    this.cartSubscription = this.cartService.cart$.subscribe(() => {
      this.updateCartCount();
    });
  }

  ngOnDestroy(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }

  updateCartCount(): void {
    const cart = this.cartService.getCart();
    this.cartItemCount = cart.reduce((total, group) => {
      return total + group.products.reduce((sum, item) => sum + item.quantity, 0);
    }, 0);
  }

  toggleCollapse(): void {
    this.isCollapsed = !this.isCollapsed;
  }

  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  getDashboardLink(): string {
    if (this.authService.isInRole('Admin')) {
      return '/admin';
    } else if (this.authService.isInRole('Vendor')) {
      return '/vendor';
    } else if (this.authService.isInRole('Customer')) {
      return '/user';
    } else {
      return '/login';
    }
  }

}