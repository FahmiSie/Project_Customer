import {  IsNotEmpty, IsNumber, IsString , IsOptional} from "class-validator";
import { Category } from "@prisma/client"

export class UpdateMenuDto {

@IsOptional()
@IsString()
name : string;

@IsOptional()
@IsNumber()
price : number;

@IsOptional()
@IsString()
category : Category;

@IsOptional()
@IsString()
description: string;
}
