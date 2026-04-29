import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="admin">
      <header class="admin__header">
        <h1>Painel Admin</h1>
        <a routerLink="/dashboard" class="btn btn--secondary"> ← Voltar ao Dashboard </a>
      </header>

      <div class="admin__sections">
        <div class="section-card">
          <h2>Dispositivos</h2>
          <p>Gerencie os dispositivos IoT conectados ao sistema.</p>
        </div>
        <div class="section-card">
          <h2>Alertas</h2>
          <p>Configure regras e thresholds de alerta por dispositivo.</p>
        </div>
        <div class="section-card">
          <h2>Configurações</h2>
          <p>Parâmetros globais da plataforma SmartMetrics.</p>
        </div>
      </div>
    </div>
  `,
  styleUrl: './admin.component.scss',
})
export class AdminComponent {}
