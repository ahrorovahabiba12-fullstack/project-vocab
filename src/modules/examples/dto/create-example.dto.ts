import { IsString, IsInt } from "class-validator";
import { Type } from "class-transformer";

export class CreateExampleDto {
    @Type(() => Number)
    @IsInt()
    meaning_id!: number;

    @IsString()
    value!: string;

    @IsString()
    usage!: string;
}