import { Injectable } from '@nestjs/common';
import { BcryptService } from '../bcrypt/bcrypt.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,  
  ) {}

  async create(createUserDto: CreateUserDto) {
    try {
      const { name, email, password } = createUserDto;

      // build a plain object first to avoid TS complaining about object literal excess properties
      const data: any = {
        name,
        email,
        password: await this.bcrypt.hashPassword(password),
      };

      const createUser = await this.prisma.user.create({ data });

      return {
        success: true,
        message: 'User created successfully',
        data: createUser,
      };
    } catch (error) {
      return {
        success: false,
        message: `Error when creating user: ${error.message}`,
        data: null,
      };
    }
  }

  async findAll() {
    try {
      const users = await this.prisma.user.findMany();
      return {
        success: true,
        message: 'Users data found successfully',
        data: users,
      };
    } catch (error) {
      return {
        success: false,
        message: `Error when getting users: ${error.message}`,
        data: null,
      };
    }
  }

  async findOne(id: number) {
    try {
      const user = await this.prisma.user.findUnique({ where: { id } });
      if (!user) {
        return {
          success: false,
          message: 'User not found',
          data: null,
        };
      }
      return {
        success: true,
        message: 'User found successfully',
        data: user,
      };
    } catch (error) {
      return {
        success: false,
        message: `Error when finding user: ${error.message}`,
        data: null,
      };
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const findUser = await this.prisma.user.findUnique({ where: { id } });
      if (!findUser) {
        return {
          success: false,
          message: 'User does not exist',
          data: null,
        };
      }

      const { name, email, password, role } = updateUserDto;

      // build data object only with provided fields to avoid type mismatches
      const data: any = {};
      if (name !== undefined) data.name = name;
      if (email !== undefined) data.email = email;
      if (password !== undefined)
        data.password = await this.bcrypt.hashPassword(password);

      const updatedUser = await this.prisma.user.update({
        where: { id : id },
        data: {
          name: name ?? findUser.name,
          email: email ?? findUser.email,
          role : role ?? findUser.role,
          password : password ? await this.bcrypt.hashPassword(password) : findUser.password
        }
      });

      return {
        success: true,
        message: 'User updated successfully',
        data: updatedUser,
      };
    } catch (error) {
      return {
        success: false,
        message: `Error when updating user: ${error instanceof Error ? error.message : error}`,
        data: null,
      };
    }
  }
  async remove(id: number) {
    try {
      const findUser = await this.prisma.user.findUnique({ where: { id } });
      if (!findUser) {
        return {
          success: false,
          message: 'User does not exist',
          data: null,
        };
      }

      const deleteUser = await this.prisma.user.delete({ where: { id } });

      return {
        success: true,
        message: 'User has deleted',
        data: null,
      };
    } catch (error) {
      return {
        success: false,
        message: `Error when deleting user: ${error.message}`,
        data: null,
      };
    }
  }
}
