import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard">
      <header class="dashboard__header">
        <h1>SmartMetrics</h1>
        <span class="badge badge--live">● Live</span>
      </header>
      <div class="dashboard__grid">
        <div class="metric-card">
          <span class="metric-card__label">Dispositivos ativos</span>
          <span class="metric-card__value">-</span>
        </div>
        <div class="metric-card">
          <span class="metric-card__label">Métricas por segundo</span>
          <span class="metric-card__value">—</span>
        </div>
        <div class="metric-card">
          <span class="metric-card__label">Alertas ativos</span>
          <span class="metric-card__value">—</span>
        </div>
      </div>
      <div class="chart-placeholder">
        <span>Gráfico de telemetria em tempo real — em breve</span>
      </div>
    </div>
  `,
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {}
