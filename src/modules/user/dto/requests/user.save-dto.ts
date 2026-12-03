import {IsEmail,IsNotEmpty,IsString,Length,Matches,NotContains,} from 'class-validator';

export class UserSaveDto {
  @IsString({message: 'Name must contain text only',})
  @IsNotEmpty({message: 'Name is required',})
  @Length(2, 30, {message: 'Name must be between 2 and 30 characters',})
  @Matches(/^[A-Za-z\-' ]+$/, {
  message:'Name should contain only letters, spaces, dashes and apostrophes',})
  name: string;
  

  @IsNotEmpty()
  @IsEmail({}, { message: 'Invalid email format'})
  email: string;

  
  @IsNotEmpty({
  message: 'Password is required',})
  @NotContains(' ', {
  message: 'Password should not contain spaces',})
  @Length(8, 32, {
  message: 'Password must be between 8 and 32 characters',})
  @Matches(
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/,
  {
    message:
      'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character',
  })
  password: string;


  @IsNotEmpty({
  message: 'Phone number is required',})
  @Matches(/^\+?[0-9]{9,15}$/, {
  message:'Phone number must contain 9 to 15 digits and may start with +',})
  phone: string;
}
