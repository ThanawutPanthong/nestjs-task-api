import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";

export enum TaskStatus {
    TODO = 'TODO',
    DOING = 'DOING',
    DONE = 'DONE'
}

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsEnum(TaskStatus)
    @IsNotEmpty()
    status: TaskStatus;
}
