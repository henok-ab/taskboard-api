import { Controller, Get, Post, Patch, Body, Param,UseGuards, Req, Delete } from '@nestjs/common';
import { TasksService } from './tasks.service'; // Importing the TasksService to handle business logic
import { JwtAuthGuard } from '../auth/auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard) // Applying JwtAuthGuard to protect all routes in this controller
@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}// Injecting the TasksService to use its methods
 @Get()
  findAll(@Req() req) {
    return this.tasksService.findAll(req.user.id);
  }

  @Post()
  create(@Body('title') title: string, @Req() req) {
     console.log(title);     // "My first DB task"
    console.log(req.user); // { id: 1, email: '
    return this.tasksService.create(title, req.user.id);  }

  @Patch(':id')
  toggle(@Param('id') id: string, @Req() req) {
    return this.tasksService.toggle(+id, req.user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req) {
    return this.tasksService.remove(+id, req.user.id); //
  }}
