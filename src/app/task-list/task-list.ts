import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskItem } from './task-item/task-item';
import { NgFor } from '@angular/common';

@Component({
  selector: 'task-list',
  imports: [FormsModule, TaskItem, NgFor],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss'
})
export class TaskList {
 tasks = [
    { id: 1, title: 'Learn Angular', completed: false },
    { id: 2, title: 'Practice @Input and @Output', completed: false }
  ];

  newTaskTitle = '';

  get completedCount() {
    return this.tasks.filter(t => t.completed).length;
  }

  toggleTask(id: number) {
    const task = this.tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
  }

  addTask() {
    if (!this.newTaskTitle.trim()) return;
    this.tasks.push({
      id: Date.now(),
      title: this.newTaskTitle,
      completed: false
    });
    this.newTaskTitle = '';
  }
}
