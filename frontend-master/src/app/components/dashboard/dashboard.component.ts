// src/app/components/dashboard/dashboard.component.ts

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatMenuModule,
    MatDividerModule
  ],
  template: `
    <div class="dashboard-container">
      <mat-toolbar color="primary" class="toolbar">
        <span class="toolbar-title">User Management System</span>
        <span class="spacer"></span>
        
        <button 
          mat-button 
          *ngIf="isAdmin"
          (click)="goToAdmin()">
          <mat-icon>admin_panel_settings</mat-icon>
          Admin Panel
        </button>
        
        <button mat-icon-button [matMenuTriggerFor]="menu">
          <mat-icon>account_circle</mat-icon>
        </button>
        
        <mat-menu #menu="matMenu">
          <div class="user-info">
            <p class="user-name">{{ currentUser?.firstName }} {{ currentUser?.lastName }}</p>
            <p class="user-email">{{ currentUser?.email }}</p>
          </div>
          <mat-divider></mat-divider>
          <button mat-menu-item (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span>Déconnexion</span>
          </button>
        </mat-menu>
      </mat-toolbar>
      
      <div class="content">
        <div class="welcome-section">
          <h1>Bienvenue, {{ currentUser?.firstName }} !</h1>
          <p>Vous êtes connecté à votre tableau de bord</p>
        </div>
        
        <div class="cards-grid">
          <mat-card class="info-card">
            <mat-card-header>
              <mat-icon class="card-icon">person</mat-icon>
              <mat-card-title>Profil</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="info-item">
                <strong>Nom complet:</strong>
                <span>{{ currentUser?.firstName }} {{ currentUser?.lastName }}</span>
              </div>
              <div class="info-item">
                <strong>Email:</strong>
                <span>{{ currentUser?.email }}</span>
              </div>
              <div class="info-item">
                <strong>Rôles:</strong>
                <span>{{ getRolesDisplay() }}</span>
              </div>
              <div class="info-item">
                <strong>Statut:</strong>
                <span class="status-badge" [class.active]="currentUser?.enabled">
                  {{ currentUser?.enabled ? 'Actif' : 'Inactif' }}
                </span>
              </div>
            </mat-card-content>
          </mat-card>
          
          <mat-card class="info-card">
            <mat-card-header>
              <mat-icon class="card-icon">security</mat-icon>
              <mat-card-title>Sécurité</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="security-item">
                <mat-icon color="primary">check_circle</mat-icon>
                <span>Authentification JWT active</span>
              </div>
              <div class="security-item">
                <mat-icon color="primary">check_circle</mat-icon>
                <span>Compte vérifié</span>
              </div>
              <div class="security-item">
                <mat-icon color="primary">check_circle</mat-icon>
                <span>Connexion sécurisée</span>
              </div>
            </mat-card-content>
          </mat-card>
          
          <mat-card class="info-card">
            <mat-card-header>
              <mat-icon class="card-icon">info</mat-icon>
              <mat-card-title>Informations</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="info-item">
                <strong>ID Utilisateur:</strong>
                <span>{{ currentUser?.id }}</span>
              </div>
              <div class="info-item">
                <strong>Date d'inscription:</strong>
                <span>{{ formatDate(currentUser?.createdAt) }}</span>
              </div>
              <div class="info-item">
                <strong>Type de compte:</strong>
                <span>{{ isAdmin ? 'Administrateur' : 'Utilisateur' }}</span>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      min-height: 100vh;
      background-color: #f5f5f5;
    }
    
    .toolbar {
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .toolbar-title {
      font-size: 20px;
      font-weight: 500;
    }
    
    .spacer {
      flex: 1;
    }
    
    .user-info {
      padding: 16px;
      min-width: 200px;
    }
    
    .user-name {
      font-weight: 600;
      margin: 0 0 4px 0;
    }
    
    .user-email {
      color: #666;
      font-size: 14px;
      margin: 0;
    }
    
    .content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    
    .welcome-section {
      text-align: center;
      margin-bottom: 40px;
    }
    
    .welcome-section h1 {
      font-size: 36px;
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
    }
    
    .welcome-section p {
      font-size: 18px;
      color: #666;
    }
    
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 24px;
    }
    
    .info-card {
      padding: 20px;
    }
    
    .info-card mat-card-header {
      display: flex;
      align-items: center;
      margin-bottom: 20px;
    }
    
    .card-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      margin-right: 12px;
      color: #667eea;
    }
    
    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #eee;
    }
    
    .info-item:last-child {
      border-bottom: none;
    }
    
    .status-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      background-color: #eee;
      color: #666;
    }
    
    .status-badge.active {
      background-color: #4caf50;
      color: white;
    }
    
    .security-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 0;
    }
    
    .security-item mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }
  `]
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  
  currentUser: User | null = null;
  isAdmin = false;
  
  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isAdmin = this.authService.isAdmin();
    });
  }
  
  logout(): void {
    this.authService.logout();
  }
  
  goToAdmin(): void {
    this.router.navigate(['/admin']);
  }
  
  getRolesDisplay(): string {
    return this.currentUser?.roles?.map(role => 
      role.replace('ROLE_', '')
    ).join(', ') || 'N/A';
  }
  
  formatDate(date: Date | undefined): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}