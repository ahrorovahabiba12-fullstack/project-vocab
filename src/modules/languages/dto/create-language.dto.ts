import {
    IsString,
    IsBoolean,
    IsOptional,
    MaxLength,
} from "class-validator";

export class CreateLanguageDto {
    @IsString()
    @MaxLength(64)
    title!: string;

    @IsString()
    @MaxLength(64)
    native_title!: string;

    @IsString()
    @MaxLength(8)
    short_code!: string;

    @IsOptional()
    @IsBoolean()
    is_rtl?: boolean;
}