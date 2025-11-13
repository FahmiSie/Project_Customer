import { Injectable } from '@nestjs/common';
import { read } from 'fs';
import { find } from 'rxjs';

@Injectable()
export class UserService {
private readonly users = [];

findAll(): string[] {

    return this.users;
  } 
}