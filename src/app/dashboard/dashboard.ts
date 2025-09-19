import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, Input, OnInit, PLATFORM_ID, WritableSignal } from '@angular/core';
import { Chart, ChartModule } from 'angular-highcharts';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, ChartModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {
  @Input() transfers!: WritableSignal<{ name: string; amount: number }[]>;
  chart!: Chart;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.updateChart();
    }
  }

  updateChart() {
    const data = this.transfers().map(t => t.amount);
    const categories = this.transfers().map(t => t.name);

    this.chart = new Chart({
      chart: { type: 'column' },
      title: { text: 'Recent transfers' },
      xAxis: { categories },
      yAxis: { title: { text: 'Value (€)' } },
      plotOptions: {
        column: {
          borderRadius: 50,
          color: '#002fff',
        },
      },
      series: [
        { name: 'Transfers', data, type: 'column' }
      ],
    });
  }
}
