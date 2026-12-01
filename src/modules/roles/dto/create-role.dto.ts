import { IsString, IsOptional, MaxLength } from "class-validator";

export class CreateRoleDto {
    @IsString()
    @MaxLength(128)
    title!: string;

    @IsOptional()
    @IsString()
    description?: string | null;
}