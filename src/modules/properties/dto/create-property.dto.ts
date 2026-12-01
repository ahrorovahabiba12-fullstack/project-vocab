import {
    IsString,
    IsInt,
    IsOptional,
    MaxLength,
} from "class-validator";
import { Type } from "class-transformer";

export class CreatePropertyDto {
    @Type(() => Number)
    @IsInt()
    category_id!: number;

    @IsString()
    @MaxLength(64)
    value!: string;

    @IsOptional()
    @IsString()
    description?: string | null;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    position?: number;
}