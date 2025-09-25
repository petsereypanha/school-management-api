import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsOptional, IsString, Matches, MinLength } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";

export class CreateStudentDto {
  @ApiProperty({ description: 'Name of the student', minLength: 3 })
  @MinLength(3, {
    message: i18nValidationMessage('validation.minLength', {
      min: 3,
    }),
  })
  @IsString()
  @Matches(/^[a-zA-Z\s]*$/, {
    message: i18nValidationMessage('validation.alphanumeric'),
  })
  name: string;

  @ApiProperty({
    description: 'Email of the student',
    example: 'user@example.com',
  })
  @IsEmail({}, { message: i18nValidationMessage('validation.invalid') })
  @Matches(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, {
    message: i18nValidationMessage('validation.format'),
  })
  email: string;

  @ApiProperty({
    description: 'Phone number of the student',
    example: '+1234567890',
  })
  @IsString()
  @IsOptional()
  phone: string;

  @ApiProperty({
    description: 'Address of the student',
    example: '1234 Main Street',
  })
  @IsString()
  @IsOptional()
  address: string;

  @ApiProperty({
    description: 'Blood type of the student',
    example: 'A+',
  })
  @IsString()
  @IsOptional()
  bloodType: string;

}
