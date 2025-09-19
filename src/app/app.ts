import { Component, signal } from '@angular/core';
import { TransferListComponent } from './transfer-list/transfer-list';
import { DashboardComponent } from './dashboard/dashboard';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TransferListComponent, DashboardComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  transfers = signal([
    { id: 8274420411123, name: 'Transfer 8274420411123', amount: 500, completed: false },
    { id: 4204111226769, name: 'Transfer 4204111226769', amount: 1200, completed: true },
  ]);

  selectedView = 'transfers';

  onTransferUpdate(updated: any[]) {
    this.transfers.set(updated);
  }
}