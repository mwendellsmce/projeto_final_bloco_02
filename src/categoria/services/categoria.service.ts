import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Categoria } from "../entities/categoria.entity";

@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>
    ) { }

    // 1. Buscar Todas as Categorias 
    async findAll(): Promise<Categoria[]> {
        return await this.categoriaRepository.find();
    }

    // 2. Buscar Categoria por ID
    async findById(id: number): Promise<Categoria> {
        const categoria = await this.categoriaRepository.findOne({
            where: { id }
        });

        if (!categoria) {
            throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);
        }

        return categoria;
    }

    // 3. Buscar Categoria por descricao
    async findByDescricao(descricao: string): Promise<Categoria[]> {
        return await this.categoriaRepository.find({
            where: {
                descricao: ILike(`%${descricao}%`)
            }
        });
    }

    // 4. Criar Categoria
    async create(categoria: Categoria): Promise<Categoria> {
        return await this.categoriaRepository.save(categoria);
    }

    // 5. Atualizar Categoria
    async update(categoria: Categoria): Promise<Categoria> {
        if (!categoria.id) {
            throw new HttpException('O ID da Categoria é obrigatório para atualização!', HttpStatus.BAD_REQUEST);
        }

        await this.findById(categoria.id);
        
        return await this.categoriaRepository.save(categoria);
    }

    // 6. Deletar Categoria
    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id);

        return await this.categoriaRepository.delete(id);
    }
}