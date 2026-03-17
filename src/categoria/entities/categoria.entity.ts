import { Transform, TransformFnParams } from "class-transformer";
import { IsNotEmpty, Length } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'tb_categorias' })
export class Categoria {

    @PrimaryGeneratedColumn()
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({ message: 'O Nome da categoria é obrigatório' })
    @Length(3, 100, { message: 'O Nome deve ter entre 3 e 100 caracteres' })
    @Column({ length: 100, nullable: false })
    nome: string;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({ message: 'A Descrição é obrigatória' })
    @Length(5, 255, { message: 'A Descrição deve ter entre 5 e 255 caracteres' })
    @Column({ length: 255, nullable: false })
    descricao: string;
}