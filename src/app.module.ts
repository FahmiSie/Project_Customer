import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserController } from './user/user.controller';
import { UserService } from './user/user.service';
import { MenuController } from './menu/menu.controller';
import { TodosModule } from '../todo-app/src/todos/todos.module';
import { SiswaModule } from './siswa/siswa.module';
import { SiswaController } from './siswa/siswa.controller';
import { SiswaService } from './siswa/siswa.service';
import { UsersModule } from './users/users.module';
import { BcryptService } from './bcrypt/bcrypt.service';
import { BcryptModule } from './bcrypt/bcrypt.module';
import { AuthModule } from './auth/auth.module';
import { MenuModule } from './menu/menu.module';
import { TransaksiModule } from './transaksi/transaksi.module';


@Module({
  imports: [TodosModule, SiswaModule, UsersModule, BcryptModule, AuthModule, MenuModule, TransaksiModule],
  controllers: [AppController, UserController, MenuController, SiswaController, SiswaController],
  providers: [AppService, UserService, SiswaService, SiswaService, BcryptService],
})
export class AppModule {}
