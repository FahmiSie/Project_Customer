import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { TransaksiService } from './transaksi.service';
import { CreateTransaksiDto } from './dto/create-transaksi.dto';
import { AuthGuard } from '@nestjs/passport';
import { RoleGuard, Roles } from 'src/helper/roles-guards';


@Controller('transaction')
export class TransaksiController {
 constructor(private readonly transaksiService: TransaksiService) { }


 @Post()
 create(@Body() createTransaksiDto: CreateTransaksiDto) {
   return this.transaksiService.create(createTransaksiDto);
 }


 @Get()
 @UseGuards(AuthGuard('jwt'), RoleGuard)
 @Roles('ADMIN')
 findAll() {
   return this.transaksiService.findAll();
 }


 @Get(':id')
 @UseGuards(AuthGuard('jwt'), RoleGuard)
 @Roles('ADMIN')
 findOne(@Param('id') id: number) {
   return this.transaksiService.findOne(+id);
 }
}
