import { IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';

export class SignInDto {
    @IsString()
    @IsNotEmpty()
    username!: string;

    @IsPhoneNumber('UZ')
    @IsNotEmpty()
    phoneNumber!: string;
}
