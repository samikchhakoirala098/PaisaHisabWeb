import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  fullName!: string;

  @IsEmail()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  email!: string;

  @Matches(/^9[78]\d{8}$/, { message: 'phoneNumber must be a valid 10-digit Nepali mobile number' })
  phoneNumber!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(64)
  password!: string;
}
