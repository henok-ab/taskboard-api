import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TasksService {

    constructor(private  prismaService: PrismaService) {}// Injecting PrismaService to interact with the database


    findAll(userId: number) {
  return this.prismaService.task.findMany({
    where: { userId },
  });
}


    create(title: string, userId: number) {
  return this.prismaService.task.create({
    
    data: {
      title,
      userId,
      completed: false,
    },
  });
}


  private async findOwnedTask(id: number, userId: number) {
  const task = await this.prismaService.task.findFirst({
    where: { id, userId },
  });

  if (!task) {
    throw new NotFoundException('Task not found');
  }

  return task;
}



    async toggle(id: number, userId: number) {
  const task = await this.findOwnedTask(id, userId);

  return this.prismaService.task.update({
    where: { id },
    data: {
      completed: !task.completed,
    },
  });
}
   async remove(id: number, userId: number) {
  await this.findOwnedTask(id, userId);

  return this.prismaService.task.delete({
    where: { id },
  });
}






    
  }