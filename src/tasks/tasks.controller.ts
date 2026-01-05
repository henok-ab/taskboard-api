import { Controller, Get, Post, Patch, Body, Param,UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service'; // Importing the TasksService to handle business logic
import { AuthGuard } from '../auth/auth/auth.guard'; // Importing AuthGuard to protect routes

@UseGuards(AuthGuard) // Applying AuthGuard to protect all routes in this controller
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}// Injecting the TasksService to use its methods
@Get()
  getTasks() {
    return this.tasksService.findAll(); // Calls the findAll method from TasksService to get all tasks
  }
@Post()
  createTask(@Body() task: { title: string }) {  //@Body() decorator to extract the task data from the request body
    return this.tasksService.create(task); // Calls the create method from TasksService to add a new task
  }
@Patch(':id')
  toggleTask(@Param('id') id: string) {  //@Param() decorator to extract the task ID from the route parameter
    return this.tasksService.toggle(id); // Calls the toggle method from TasksService to toggle the task's completed status
  }
}
