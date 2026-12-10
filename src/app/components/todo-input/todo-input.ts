import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-input',
  imports: [FormsModule],
  templateUrl: './todo-input.html',
  styleUrl: './todo-input.css',
})
export class TodoInput {
  @Output() taskAdded=new EventEmitter<string>()
  

  newTask:string=''

  addTask(){
  if(this.newTask.trim()){
   this.taskAdded.emit(this.newTask.trim())
   this.newTask=''
  }
  
  }

}
