import { NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'task-item',
  imports: [NgIf],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss'
})
export class TaskItem {
 @Input() task!: { id: number; title: string; completed: boolean };
 @Output() toggle = new EventEmitter<number>();

  toggleComplete() {
    this.toggle.emit(this.task.id);
  }
}
