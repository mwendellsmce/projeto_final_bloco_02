import { Transform, TransformFnParams } from "class-transformer";
import { IsNotEmpty, IsNumber, IsPositive, Length } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";
import { NumericTransformer } from "../../util/numerictransformer";

@Entity({ name: 'tb_produtos' })
export class Produto {

    @PrimaryGeneratedColumn()
    id: number;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({ message: 'O Nome do produto é obrigatório' })
    @Length(3, 100, { message: 'O Nome deve ter entre 3 e 100 caracteres' })
    @Column({ length: 100, nullable: false })
    nome: string;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({ message: 'A Descrição é obrigatória' })
    @Length(5, 255, { message: 'A Descrição deve ter entre 5 e 255 caracteres' })
    @Column({ length: 255, nullable: false })
    descricao: string;

    @IsNumber({ maxDecimalPlaces: 2 })
    @IsNotEmpty({ message: 'O Preço é obrigatório' })
    @IsPositive({ message: 'O Preço deve ser um valor positivo' })
    @Column({ type: "decimal", precision: 10, scale: 2, transformer: new NumericTransformer() })
    preco: number;

    @Transform(({ value }: TransformFnParams) => value?.trim())
    @IsNotEmpty({ message: 'A URL da Foto é obrigatória' })
    @Column({ length: 5000 })
    foto: string;

    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: "CASCADE"
    })
    categoria: Categoria;
}
