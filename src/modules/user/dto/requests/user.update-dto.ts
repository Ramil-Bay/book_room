import {IsString,IsNotEmpty,Length,Matches} from 'class-validator';

export class UserUpdateDto {
  @ IsString({message: 'Name must contain text only',})
  @IsNotEmpty({message: 'Name is required',})
  @Length(2, 30, {message: 'Name must be between 2 and 30 characters',})
  @Matches(/^[A-Za-z\-' ]+$/, {
  message:'Name should contain only letters, spaces, dashes and apostrophes',
})
  newName: string;

}