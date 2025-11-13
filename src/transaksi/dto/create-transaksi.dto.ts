import { IsNotEmpty, IsNumber, IsString, ValidateNested } from 'class-validator';
import { Payment} from '@prisma/client';

export class CreateTransaksiDto {
    @IsNotEmpty()
    @IsString()
    paymentMethod : Payment;

    @IsNotEmpty()
    @IsString()
    orderName : string;

    @IsNotEmpty()
    @ValidateNested()
    detail : DetailMenuDto[];

}

export class DetailMenuDto {
    @IsNotEmpty()
    @IsNumber()
    menuId : number;
    
    @IsNumber()
    @IsNotEmpty()
    quantity : number;
}


