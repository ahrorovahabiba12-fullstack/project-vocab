import {
  IsString,
  IsOptional,
  MaxLength,
} from "class-validator";

export class CreatePermissionDto {
  @IsString()
  @MaxLength(32)
  resource!: string;

  @IsString()
  @MaxLength(32)
  action!: string;

  @IsOptional()
  @IsString()
  description?: string | null;
}