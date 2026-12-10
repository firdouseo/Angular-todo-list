import { Component, Input,Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-todo-list',
  imports: [],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  @Input()  tasks:string[]=[]

  @Output() taskDeleted=new EventEmitter<string>()

  deleteTask(task:string){
    this.taskDeleted.emit(task)
  }
}
