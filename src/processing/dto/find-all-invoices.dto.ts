import { IsOptional, IsString } from 'class-validator';

export class FindAllInvoicesDto {
  @IsOptional()
  @IsString()
  num_cliente?: string;

  @IsOptional()
  @IsString()
  mes_referencia?: string;
}
