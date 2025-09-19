import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, WritableSignal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-transfer-list',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './transfer-list.html',
  styleUrls: ['./transfer-list.scss']
})
export class TransferListComponent {
  @Input() transfers!: WritableSignal<any[]>;
  @Output() update = new EventEmitter<any[]>();

  toggleCompleted(id: number) {
    const updated = this.transfers().map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    this.transfers.set(updated);
    this.update.emit(updated);
  }

  addTransfer() {
    const newTransfer = {
      id: Date.now(),
      name: `Transfer ${Date.now()}`,
      amount: Math.floor(Math.random() * 2000),
      completed: false
    };
    const updated = [...this.transfers(), newTransfer];
    this.transfers.set(updated);
    this.update.emit(updated);
  }

  deleteTransfer(id: number) {
    const updated = this.transfers().filter(t => t.id !== id);
    this.transfers.set(updated);
    this.update.emit(updated);
  }
}