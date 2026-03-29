
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail({},{
    message: 'Vous devez fournir une adresse email valide',
  })
  email: string;

  @IsNotEmpty()
  @MinLength(6, {
    message: 'Le mot de passe doit avoir au moins 8 caractères',
  })
  password: string;

  @IsString({
    message: 'Le nom doit être une chaîne de caractères',
  })
  name: string;
}
