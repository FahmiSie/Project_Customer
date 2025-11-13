import { Injectable } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class MenuService {
  constructor(private prisma: PrismaService) {}

  async create(createMenuDto: CreateMenuDto) {
    try {
      const { name, price, category, description } = createMenuDto;

      const createMenu = await this.prisma.menu.create({
        data: {
          name,
          price: Number(price),
          category,
          description,
        },
      });

      return {
        success: true,
        message: 'Menu created successfully',
        data: createMenu,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }

  async findAll() {
    try {
      const menus = await this.prisma.menu.findMany();

      return {
        success: true,
        message: 'All menus have been retrieved',
        data: menus,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }

  async findOne(id: number) {
    try {
      const findMenu = await this.prisma.menu.findFirst({
        where: { id },
      });

      if (!findMenu) {
        return {
          success: false,
          message: 'Menu does not exist',
          data: null,
        };
      }

      return {
        success: true,
        message: 'Menu has been retrieved',
        data: findMenu,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }

  async update(id: number, updateMenuDto: UpdateMenuDto) {
    try {
      const findMenu = await this.prisma.menu.findFirst({ where: { id } });

      if (!findMenu) {
        return {
          success: false,
          message: `Menu does not exist`,
          data: null,
        };
      }

      const { name, price, category, description } = updateMenuDto;

      const updatedMenu = await this.prisma.menu.update({
        where: { id },
        data: {
          name: name ?? findMenu.name,
          price: price ? Number(price) : findMenu.price,
          category: category ?? findMenu.category,
          description: description ?? findMenu.description,
        },
      });

      return {
        success: true,
        message: 'Menu updated successfully',
        data: updatedMenu,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }

  async remove(id: number) {
    try {
      const findMenu = await this.prisma.menu.findFirst({ where: { id } });
      if (!findMenu) {
        return {
          success: false,
          message: 'Menu does not exist',
          data: null,
        };
      }

      const deletedMenu = await this.prisma.menu.delete({ where: { id } });

      return {
        success: true,
        message: 'Menu has been deleted',
        data: deletedMenu,
      };
    } catch (error) {
      return {
        success: false,
        message: `Something went wrong: ${error.message}`,
        data: null,
      };
    }
  }
}
