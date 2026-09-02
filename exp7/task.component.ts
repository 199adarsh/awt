/*
  EXPERIMENT NO: 07 - Angular Fundamentals & Task Manager

  ======================================================================
  CORE ANGULAR CONCEPTS (VIVA / EXAM PREP):
  ======================================================================
  1. What is Angular?
     - A TypeScript-based open-source framework by Google for building
       Single Page Applications (SPAs).

  2. What is "ng"?
     - "ng" stands for Angular (derived from aNGular).
     - It is the CLI command prefix (`ng new`, `ng serve`) and the prefix 
       for built-in directives (`ngModel`, `ngFor`, `ngIf`).

  3. What is a Component?
     - The fundamental UI building block. Decorated with `@Component` which
       metadata specifies:
       * selector: Custom HTML tag name (`app-task`).
       * templateUrl: Linked HTML view.
       * Class: Holds data/state and business methods.

  4. What is NgModule?
     - A container (@NgModule) that groups components, directives, pipes, 
       and services. `FormsModule` must be imported to enable `ngModel`.

  5. What is a Directive?
     - Classes that add new behavior or modify DOM elements.
     - Structural Directives (prefixed with `*`): alter DOM layout by adding/removing
       elements (e.g., `*ngFor` repeats elements, `*ngIf` conditionally renders).
     - Attribute Directives: change appearance/behavior (e.g., `ngClass`, `ngStyle`).

  6. Four Types of Data Binding:
     - Interpolation: `{{ expression }}` (Component -> DOM)
     - Property Binding: `[property]="value"` (Component -> DOM element property)
     - Event Binding: `(event)="handler()"` (DOM event -> Component method)
     - Two-Way Binding: `[(ngModel)]="property"` (Banana-in-a-box syntax,
       keeps DOM input and Component variable synchronized continuously).

  ======================================================================
  SETUP & RUN:
  ======================================================================
  Method 1: Direct Browser Run
    Double-click `exp7/index.html` (zero setup, no npm needed).

  Method 2: Angular CLI
    npm install -g @angular/cli
    ng new task-manager --defaults
    cd task-manager
    ng serve
*/

import { Component } from '@angular/core';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html'
})
export class TaskComponent {
  tasks: Task[] = [];
  newTaskTitle = '';
  editingTask: Task | null = null;
  editingTitle = '';
  private nextId = 1;

  // 1. CREATE
  addTask(): void {
    if (!this.newTaskTitle.trim()) return;
    this.tasks.push({
      id: this.nextId++,
      title: this.newTaskTitle.trim(),
      completed: false
    });
    this.newTaskTitle = '';
  }

  // 2. UPDATE (Edit & Save)
  startEdit(task: Task): void {
    this.editingTask = task;
    this.editingTitle = task.title;
  }

  saveEdit(): void {
    if (this.editingTask && this.editingTitle.trim()) {
      this.editingTask.title = this.editingTitle.trim();
    }
    this.cancelEdit();
  }

  cancelEdit(): void {
    this.editingTask = null;
    this.editingTitle = '';
  }

  // 3. DELETE
  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}
