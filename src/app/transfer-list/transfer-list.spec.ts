import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TransferListComponent } from './transfer-list';
import { FormsModule } from '@angular/forms';
import { signal, WritableSignal } from '@angular/core';

describe('TransferListComponent', () => {
  let component: TransferListComponent;
  let fixture: ComponentFixture<TransferListComponent>;
  let transfers: WritableSignal<any[]>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransferListComponent, FormsModule],
    }).compileComponents();

    transfers = signal([
      { id: 1, name: 'Transfer 1', amount: 100, completed: false },
      { id: 2, name: 'Transfer 2', amount: 200, completed: true },
    ]);

    fixture = TestBed.createComponent(TransferListComponent);
    component = fixture.componentInstance;
    component.transfers = transfers;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display transfers in the list', () => {
    const listItems = fixture.nativeElement.querySelectorAll('li');
    expect(listItems.length).toBe(2);
    expect(listItems[0].textContent).toContain('Transfer 1');
    expect(listItems[1].textContent).toContain('Transfer 2');
  });

  it('should add a new transfer', () => {
    const oldLength = transfers().length;
    component.addTransfer();
    fixture.detectChanges();
    expect(transfers().length).toBe(oldLength + 1);
  });

  it('should toggle completed status', () => {
    const first = transfers()[0];
    component.toggleCompleted(first.id);
    fixture.detectChanges();
    expect(transfers()[0].completed).toBe(!first.completed);
  });

  it('should delete a transfer', () => {
    const oldLength = transfers().length;
    component.deleteTransfer(transfers()[0].id);
    fixture.detectChanges();
    expect(transfers().length).toBe(oldLength - 1);
  });

  it('should emit update on add', () => {
    let emitted = false;
    component.update.subscribe(() => (emitted = true));
    component.addTransfer();
    expect(emitted).toBe(true);
  });

  it('should emit update on delete', () => {
    let emitted = false;
    component.update.subscribe(() => (emitted = true));
    component.deleteTransfer(transfers()[0].id);
    expect(emitted).toBe(true);
  });

  it('should emit update on toggleCompleted', () => {
    let emitted = false;
    component.update.subscribe(() => (emitted = true));
    component.toggleCompleted(transfers()[0].id);
    expect(emitted).toBe(true);
  });
});