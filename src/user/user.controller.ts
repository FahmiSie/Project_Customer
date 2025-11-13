import { Controller, Delete, Get, Post, Put, Req } from '@nestjs/common';
import { request } from 'express';
import { Param } from '@nestjs/common';
import { get } from 'http';
import { Query } from '@nestjs/common';

@Controller('user')
export class UserController {

  
  @Get(':name')
  findOne(@Param() params: any): string {
    return `This action returns a #${params.name} user`;
  }
  
  @Post('create')
  create(): string {
    return 'This action adds a new user';
  }
  
  @Put(':id')
  update(@Param('id') id: string): string {
    return `This action updates user id #${id}`;
  }
  
  @Delete(':id')
  delete(@Param('id') id: string): string {
    return `This action delete user id #${id}`;
  }
  
  @Get()
  find(@Query('age') age: number, @Query('bread') bread: string): string {
    if (age && bread) {
      return `This action returns all user filtered by age : ${age} and bread : ${bread}`;
    }
    return 'This action returns all user';
  }
}
