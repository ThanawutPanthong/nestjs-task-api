import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { prisma } from 'src/prisma/prisma.lib';
import { Task,Prisma } from 'src/generated/prisma/client';


@Injectable()
export class TasksService {
  constructor() {}
  // private tasks: CreateTaskDto[] = [];

  async create(data: Prisma.TaskCreateInput):Promise<Task> {
   return await prisma.task.create({ data:{...data, createdAt:new Date(), updatedAt:new Date()} });
    // this.tasks.push(createTaskDto);
    // return 'This action adds a new task';
  }

  async findAll(): Promise<Task[]> {
    return await prisma.task.findMany();
  }

  async findOne(userWhereUniqueInput: Prisma.TaskWhereUniqueInput): Promise<Task | null> {
    // const task = this.tasks.find(task => task.id === id);
    const taskExist = await prisma.task.findUnique({ where: userWhereUniqueInput });
    if (!taskExist) {
      throw new NotFoundException(`Task with id ${userWhereUniqueInput.id} not found`);
    }
    return taskExist;
  }

  async update(params: {
    where: Prisma.TaskWhereUniqueInput;
    data: Prisma.TaskUpdateInput;
  }): Promise<Task> {
    // const taskIndex = this.tasks.findIndex(task => task.id === id);
    // if (taskIndex === -1) {
    //   throw new NotFoundException(`Task with id ${id} not found`);
    // }
    // this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updateTaskDto };
    // return `Task with id ${id} updated`;
    const taskExist = await prisma.task.findUnique({ where: params.where });
    if (!taskExist) {
      throw new NotFoundException(`Task with id ${params.where.id} not found`);
    }
     const { where, data } = params;
    return await prisma.task.update({ where, data: { ...data, updatedAt: new Date() } });
  }

  async remove(where: Prisma.TaskWhereUniqueInput): Promise<Task> {
    // const taskIndex = this.tasks.findIndex(task => task.id === id);
    // if (taskIndex === -1) {
    //   throw new NotFoundException(`Task with id ${id} not found`);
    // }
    // this.tasks.splice(taskIndex, 1);
    // return `Task with id ${id} removed`;
    const taskExist = await prisma.task.findUnique({ where });
    if (!taskExist) {
      throw new NotFoundException(`Task with id ${where.id} not found`);
    }
    return await prisma.task.delete({ where });
  }
}
