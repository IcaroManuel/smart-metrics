import { Component, signal } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [NgFor, RouterLink, RouterLinkActive, RouterOutlet],
  styleUrl: './layout.component.scss',
  template: `
    <div class="shell" [class.shell--collapsed]="collapsed()">
      <aside class="sidebar">
        <div class="sidebar__brand">
          <span class="sidebar__logo">SM</span>
          <span class="sidebar__name">SmartMetrics</span>
        </div>

        <nav class="sidebar__nav">
          <ul class="nav-list">
            <li *ngFor="let item of navItems" class="nav-list__item">
              <a
                class="nav-item"
                [routerLink]="item.route"
                routerLinkActive="nav-item--active"
                [title]="item.label"
              >
                <span class="nav-item__icon">{{ item.icon }}</span>
                <span class="nav-item__label">{{ item.label }}</span>
              </a>
            </li>
          </ul>
        </nav>

        <button class="sidebar__toggle" (click)="toggleSidebar()">
          <span class="toggle-icon">&#8592;</span>
        </button>
      </aside>

      <main class="content">
        <router-outlet />
      </main>
    </div>
  `,
})
export class LayoutComponent {
  collapsed = signal(false);

  navItems: NavItem[] = [
    { label: 'Dashboard', icon: '◈', route: '/dashboard' },
    { label: 'Dispositivos', icon: '⬡', route: '/admin/devices' },
    { label: 'Alertas', icon: '◉', route: '/admin/alerts' },
    { label: 'Configurações', icon: '◎', route: '/admin/settings' },
  ];

  toggleSidebar(): void {
    this.collapsed.update((v) => !v);
  }
}
