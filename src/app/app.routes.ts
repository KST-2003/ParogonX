import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'gallery', loadComponent: () => import('./pages/gallery/gallery.component').then(m => m.GalleryComponent) },
  { path: 'gallery/:id', loadComponent: () => import('./pages/content-detail/content-detail.component').then(m => m.ContentDetailComponent) },
  { path: 'stories', loadComponent: () => import('./pages/stories/stories.component').then(m => m.StoriesComponent) },
  { path: 'narrative/:id', loadComponent: () => import('./pages/narrative/narrative.component').then(m => m.NarrativeComponent) },
  { path: 'categories', loadComponent: () => import('./pages/categories/categories.component').then(m => m.CategoriesComponent) },
  { path: 'favorites', loadComponent: () => import('./pages/favorites/favorites.component').then(m => m.FavoritesComponent), canActivate: [authGuard] },
  { path: 'profile', loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent), canActivate: [authGuard] },
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent) },
  { path: 'premium', loadComponent: () => import('./pages/premium/premium.component').then(m => m.PremiumComponent) },
  { path: 'models', loadComponent: () => import('./pages/models/models.component').then(m => m.ModelsComponent), canActivate: [authGuard] },
  // Creator routes
  { path: 'creator', loadComponent: () => import('./pages/creator/creator-dashboard.component').then(m => m.CreatorDashboardComponent), canActivate: [authGuard] },
  { path: 'creator/upload', loadComponent: () => import('./pages/creator/creator-upload.component').then(m => m.CreatorUploadComponent), canActivate: [authGuard] },
  { path: 'creator/live', loadComponent: () => import('./pages/creator/creator-live.component').then(m => m.CreatorLiveComponent), canActivate: [authGuard] },
  // Settings
  { path: 'settings/account', loadComponent: () => import('./pages/settings/account-settings.component').then(m => m.AccountSettingsComponent), canActivate: [authGuard] },
  { path: 'settings/notifications', loadComponent: () => import('./pages/settings/notifications.component').then(m => m.NotificationsComponent), canActivate: [authGuard] },
  { path: 'settings/privacy', loadComponent: () => import('./pages/settings/privacy.component').then(m => m.PrivacyComponent), canActivate: [authGuard] },
  { path: 'settings/terms', loadComponent: () => import('./pages/settings/terms.component').then(m => m.TermsComponent) },
  { path: '**', redirectTo: 'home' }
];
