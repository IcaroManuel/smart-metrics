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
  templateUrl: './layout.component.html',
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
