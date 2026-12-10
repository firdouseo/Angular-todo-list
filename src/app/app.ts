import { Component, signal } from '@angular/core';
import { TodoList } from './components/todo-list/todo-list';
import { TodoInput } from './components/todo-input/todo-input';
import { Header } from './components/header/header';


@Component({
  selector:'app-root',
  imports:[TodoList,TodoInput,Header],
  templateUrl:'./app.html',
  styleUrl:'./app.css'

})
export class App {
  tasks:string[]=[
    'Learn angular',
    'practice js',
    'grow'
  ]

  

  addTask(task:string){
    this.tasks.push(task)
  }

  deleteTask(task:string){
    this.tasks = this.tasks.filter(item=>item!==task)
  }
}



