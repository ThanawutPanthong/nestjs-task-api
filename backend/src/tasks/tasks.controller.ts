import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task as TaskModel} from 'src/generated/prisma/client';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  async create(@Body() createTaskDto: CreateTaskDto): Promise<TaskModel> {
    return this.tasksService.create(createTaskDto);
  }

  @Get()
  async findAll(): Promise<TaskModel[]> {
    return this.tasksService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id',ParseIntPipe) id: number): Promise<TaskModel | null> {
    return this.tasksService.findOne({ id });
  }

  @Patch(':id')
  async update(@Param('id',ParseIntPipe) id: number, @Body() updateTaskDto: UpdateTaskDto): Promise<TaskModel> {
    return this.tasksService.update({ where: { id }, data: updateTaskDto });
  }

  @Delete(':id')
  async remove(@Param('id',ParseIntPipe) id: number): Promise<TaskModel> {
    return this.tasksService.remove({ id });
  }
}
