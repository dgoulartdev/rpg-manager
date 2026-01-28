import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CharactersService {
  constructor(private prisma: PrismaService) {}

  // CRIAR
  async create(data: Prisma.CharacterUncheckedCreateInput) {
    return this.prisma.character.create({
      data,
    });
  }

  // LISTAR TODOS
  async findAll() {
    return this.prisma.character.findMany();
  }

  // BUSCAR UM POR ID
  async findOne(id: string) {
    return this.prisma.character.findUnique({
      where: { id },
    });
  }

  // ATUALIZAR
  async update(id: string, data: Prisma.CharacterUncheckedUpdateInput) {
    return this.prisma.character.update({
      where: { id },
      data,
    });
  }

  // DELETAR
  async remove(id: string) {
    return this.prisma.character.delete({
      where: { id },
    });
  }

  // ADICIONAR ITEM AO PERSONAGEM
  async addItem(characterId: string, itemId: string, quantity: number = 1) {
    const existingEntry = await this.prisma.characterItem.findUnique({
      where: {
        characterId_itemId: {
          characterId,
          itemId,
        },
      },
    });

    if (existingEntry) {
      return this.prisma.characterItem.update({
        where: { id: existingEntry.id },
        data: { quantity: existingEntry.quantity + quantity },
      });
    } else {

      return this.prisma.characterItem.create({
        data: {
          characterId,
          itemId,
          quantity,
        },
      });
    }
  }
}