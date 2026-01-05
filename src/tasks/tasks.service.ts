import { Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
    //fake data
    private tasks = [
        { id: '1', title: 'Learn nestjs', completed: false },
        { id: '2', title: 'Understand State Management', completed: false }
    ];

    findAll() {
        return this.tasks;
    }

    create(task: { title: string }) {// Accepts an object with a title property to create a new task
        const newTask = {
            id: (this.tasks.length + 1).toString(),
            title: task.title,
            completed: false
        };
        this.tasks.push(newTask);
        return newTask;
    }

    toggle(id: string) {// Accepts a task ID to toggle its completed status
        const task = this.tasks.find(t => t.id === id);// find() method to locate the task by its ID use callback function
        if (task) {
            task.completed = !task.completed;
        }
        return task;
    }
}