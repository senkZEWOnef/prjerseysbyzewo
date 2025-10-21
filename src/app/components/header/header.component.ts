import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  isLoggedIn = false;
  user: any = null;
  cartCount = 0;
  
  // UI State
  mobileMenuOpen = false;
  userMenuOpen = false;
  showLoginModal = false;
  showRegisterModal = false;
  
  // Forms
  loginForm = {
    email: '',
    password: ''
  };
  
  registerForm = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor(private authService: AuthService) {}

  ngOnInit() {
    // Subscribe to auth state changes
    this.authService.isLoggedIn$.subscribe(isLoggedIn => {
      this.isLoggedIn = isLoggedIn;
    });
    
    this.authService.currentUser$.subscribe(user => {
      this.user = user;
    });
    
    // TODO: Subscribe to cart count from cart service
    this.cartCount = 0;
  }

  // Mobile Menu
  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }

  // User Menu
  toggleUserMenu() {
    this.userMenuOpen = !this.userMenuOpen;
  }

  closeUserMenu() {
    this.userMenuOpen = false;
  }

  // Login Modal
  openLoginModal() {
    this.showLoginModal = true;
    this.showRegisterModal = false;
  }

  closeLoginModal() {
    this.showLoginModal = false;
    this.resetLoginForm();
  }

  // Register Modal
  openRegisterModal() {
    this.showRegisterModal = true;
    this.showLoginModal = false;
  }

  closeRegisterModal() {
    this.showRegisterModal = false;
    this.resetRegisterForm();
  }

  // Modal Switching
  switchToRegister() {
    this.showLoginModal = false;
    this.showRegisterModal = true;
    this.resetLoginForm();
  }

  switchToLogin() {
    this.showRegisterModal = false;
    this.showLoginModal = true;
    this.resetRegisterForm();
  }

  // Authentication
  async login() {
    try {
      await this.authService.login(this.loginForm.email, this.loginForm.password);
      this.closeLoginModal();
    } catch (error) {
      console.error('Login failed:', error);
      // TODO: Show error message to user
    }
  }

  async register() {
    if (this.registerForm.password !== this.registerForm.confirmPassword) {
      // TODO: Show error message
      console.error('Passwords do not match');
      return;
    }

    try {
      await this.authService.register(
        this.registerForm.name,
        this.registerForm.email,
        this.registerForm.password
      );
      this.closeRegisterModal();
    } catch (error) {
      console.error('Registration failed:', error);
      // TODO: Show error message to user
    }
  }

  logout() {
    this.authService.logout();
    this.closeUserMenu();
  }

  // Form Helpers
  private resetLoginForm() {
    this.loginForm = {
      email: '',
      password: ''
    };
  }

  private resetRegisterForm() {
    this.registerForm = {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    };
  }
}