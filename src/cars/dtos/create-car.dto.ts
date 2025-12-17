import { IsString } from 'class-validator';

export class CreateCarDto {
  @IsString({ message: 'The property brand is required, try again' })
  readonly brand: string;
  @IsString()
  readonly model: string;
}
