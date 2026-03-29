
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class authUserDto {
  @IsEmail({},{
    message: 'Vous devez fournir une adresse email valide',
  })
  email: string;

  @IsNotEmpty()
  @MinLength(3, {
    message: 'Le mot de passe doit avoir au moins 8 caractères',
  })
  password: string;
}
