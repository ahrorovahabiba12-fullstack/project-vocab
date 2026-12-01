import {
    IsString,
    IsOptional,
    IsIn,
    IsDateString,
    MaxLength,
} from "class-validator";

export class CreateUserDto {
    @IsString()
    @MaxLength(64)
    username!: string;

    @IsString()
    @MaxLength(32)
    first_name!: string;

    @IsString()
    @MaxLength(32)
    last_name!: string;

    @IsOptional()
    @IsString()
    @MaxLength(256)
    profile_image?: string | null;

    @IsIn(["male", "female"])
    gender!: "male" | "female";

    @IsDateString()
    birth_date!: string;

    @IsString()
    @MaxLength(128)
    password!: string;
}