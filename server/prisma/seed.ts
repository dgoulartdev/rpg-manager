// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as dotenv from 'dotenv';

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error('❌ DATABASE_URL não encontrada no .env');
}

// No Prisma 7 com adapter PostgreSQL, precisamos configurar o pool e adapter
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Iniciando o seed...');

  // --- 1. CLASSES ---
  const classes = [
    { name: 'Bárbaro', hitDie: 'd12', description: 'Guerreiro feroz.' },
    { name: 'Bardo', hitDie: 'd8', description: 'Mestre da música e magia.' },
    { name: 'Clérigo', hitDie: 'd8', description: 'Campeão sacerdotal.' },
    { name: 'Druida', hitDie: 'd8', description: 'Sacerdote da natureza.' },
    { name: 'Guerreiro', hitDie: 'd10', description: 'Mestre do combate.' },
    { name: 'Monge', hitDie: 'd8', description: 'Mestre das artes marciais.' },
    { name: 'Paladino', hitDie: 'd10', description: 'Guerreiro sagrado.' },
    { name: 'Ranger', hitDie: 'd10', description: 'Guerreiro explorador.' },
    { name: 'Ladino', hitDie: 'd8', description: 'Especialista em furtividade.' },
    { name: 'Feiticeiro', hitDie: 'd6', description: 'Conjurador inato.' },
    { name: 'Bruxo', hitDie: 'd8', description: 'Pacto extraplanar.' },
    { name: 'Mago', hitDie: 'd6', description: 'Estudioso arcano.' },
  ];

  console.log('⚔️ Criando classes...');
  for (const cls of classes) {
    await prisma.class.upsert({
      where: { name: cls.name },
      update: {},
      create: cls,
    });
  }

  // --- 2. RAÇAS ---
  const races = [
    { name: 'Anão', speed: 25 },
    { name: 'Elfo', speed: 30 },
    { name: 'Halfling', speed: 25 },
    { name: 'Humano', speed: 30 },
    { name: 'Draconato', speed: 30 },
    { name: 'Gnomo', speed: 25 },
    { name: 'Meio-Elfo', speed: 30 },
    { name: 'Meio-Orc', speed: 30 },
    { name: 'Tiefling', speed: 30 },
  ];

  console.log('🧬 Criando raças...');
  for (const race of races) {
    await prisma.race.upsert({
      where: { name: race.name },
      update: {},
      create: race,
    });
  }

  // --- 3. USUÁRIO ---
  const user = await prisma.user.upsert({
    where: { email: 'mestre@rpg.com' },
    update: {},
    create: {
      email: 'mestre@rpg.com',
      password: '123',
    },
  });

  // --- 4. ITENS ---
  const items = [
    { name: 'Espada Longa', description: 'Arma versátil de uma mão', weight: 3.0, rarity: 'Comum' },
    { name: 'Arco Longo', description: 'Arma de longo alcance', weight: 2.0, rarity: 'Comum' },
    { name: 'Armadura de Couro', description: 'Proteção leve', weight: 10.0, rarity: 'Comum' },
    { name: 'Poção de Cura', description: 'Restaura 2d4+2 pontos de vida', weight: 0.5, rarity: 'Comum' },
    { name: 'Cajado Arcano', description: 'Foco arcano para magias', weight: 4.0, rarity: 'Incomum' },
    { name: 'Espada Flamejante', description: 'Espada mágica que causa dano de fogo', weight: 3.0, rarity: 'Raro' },
  ];

  console.log('🎒 Criando itens...');
  for (const item of items) {
    await prisma.item.upsert({
      where: { name: item.name },
      update: {},
      create: item,
    });
  }

  // --- 5. MAGIAS ---
  const spells = [
    { name: 'Bola de Fogo', level: 3, school: 'Evocação', description: 'Explosão de fogo em área' },
    { name: 'Mísseis Mágicos', level: 1, school: 'Evocação', description: 'Dardos de energia mágica' },
    { name: 'Escudo Arcano', level: 1, school: 'Abjuração', description: 'Proteção mágica temporária' },
    { name: 'Curar Ferimentos', level: 1, school: 'Evocação', description: 'Restaura pontos de vida' },
    { name: 'Detectar Magia', level: 1, school: 'Adivinhação', description: 'Revela auras mágicas' },
    { name: 'Relâmpago', level: 3, school: 'Evocação', description: 'Raio elétrico em linha' },
  ];

  console.log('✨ Criando magias...');
  for (const spell of spells) {
    await prisma.spell.upsert({
      where: { name: spell.name },
      update: {},
      create: spell,
    });
  }

  // --- 6. CAMPANHA ---
  const campaign = await prisma.campaign.upsert({
    where: { inviteCode: 'MESA001' },
    update: {},
    create: {
      name: 'A Mina Perdida de Phandelver',
      description: 'Uma aventura clássica de D&D 5e',
      inviteCode: 'MESA001',
      dungeonMasterId: user.id,
    },
  });

  // --- 7. PERSONAGENS DE EXEMPLO ---
  const mago = await prisma.class.findUnique({ where: { name: 'Mago' } });
  const guerreiro = await prisma.class.findUnique({ where: { name: 'Guerreiro' } });
  const humano = await prisma.race.findUnique({ where: { name: 'Humano' } });
  const elfo = await prisma.race.findUnique({ where: { name: 'Elfo' } });

  console.log('🎭 Criando personagens de exemplo...');

  if (mago && humano) {
    const gandalf = await prisma.character.upsert({
      where: { id: 'example-char-1' },
      update: {},
      create: {
        id: 'example-char-1',
        name: 'Gandalf',
        level: 10,
        story: 'Um poderoso mago que viaja pela Terra Média',
        strength: 10,
        dexterity: 12,
        constitution: 14,
        intelligence: 18,
        wisdom: 16,
        charisma: 15,
        playerId: user.id,
        classId: mago.id,
        raceId: humano.id,
        campaignId: campaign.id,
      },
    });

    // Adicionar itens ao inventário
    const cajado = await prisma.item.findUnique({ where: { name: 'Cajado Arcano' } });
    const pocao = await prisma.item.findUnique({ where: { name: 'Poção de Cura' } });

    if (cajado) {
      await prisma.characterItem.upsert({
        where: { characterId_itemId: { characterId: gandalf.id, itemId: cajado.id } },
        update: {},
        create: {
          characterId: gandalf.id,
          itemId: cajado.id,
          quantity: 1,
          isEquipped: true,
        },
      });
    }

    if (pocao) {
      await prisma.characterItem.upsert({
        where: { characterId_itemId: { characterId: gandalf.id, itemId: pocao.id } },
        update: {},
        create: {
          characterId: gandalf.id,
          itemId: pocao.id,
          quantity: 3,
          isEquipped: false,
        },
      });
    }

    // Adicionar magias
    const bolaDeFogo = await prisma.spell.findUnique({ where: { name: 'Bola de Fogo' } });
    const misseisMagicos = await prisma.spell.findUnique({ where: { name: 'Mísseis Mágicos' } });

    if (bolaDeFogo) {
      await prisma.characterSpell.upsert({
        where: { characterId_spellId: { characterId: gandalf.id, spellId: bolaDeFogo.id } },
        update: {},
        create: {
          characterId: gandalf.id,
          spellId: bolaDeFogo.id,
          isPrepared: true,
        },
      });
    }

    if (misseisMagicos) {
      await prisma.characterSpell.upsert({
        where: { characterId_spellId: { characterId: gandalf.id, spellId: misseisMagicos.id } },
        update: {},
        create: {
          characterId: gandalf.id,
          spellId: misseisMagicos.id,
          isPrepared: true,
        },
      });
    }
  }

  if (guerreiro && elfo) {
    const aragorn = await prisma.character.upsert({
      where: { id: 'example-char-2' },
      update: {},
      create: {
        id: 'example-char-2',
        name: 'Aragorn',
        level: 8,
        story: 'Herdeiro de Isildur e futuro rei de Gondor',
        strength: 16,
        dexterity: 14,
        constitution: 15,
        intelligence: 12,
        wisdom: 13,
        charisma: 14,
        playerId: user.id,
        classId: guerreiro.id,
        raceId: elfo.id,
        campaignId: campaign.id,
      },
    });

    // Adicionar itens
    const espada = await prisma.item.findUnique({ where: { name: 'Espada Longa' } });
    const armadura = await prisma.item.findUnique({ where: { name: 'Armadura de Couro' } });

    if (espada) {
      await prisma.characterItem.upsert({
        where: { characterId_itemId: { characterId: aragorn.id, itemId: espada.id } },
        update: {},
        create: {
          characterId: aragorn.id,
          itemId: espada.id,
          quantity: 1,
          isEquipped: true,
        },
      });
    }

    if (armadura) {
      await prisma.characterItem.upsert({
        where: { characterId_itemId: { characterId: aragorn.id, itemId: armadura.id } },
        update: {},
        create: {
          characterId: aragorn.id,
          itemId: armadura.id,
          quantity: 1,
          isEquipped: true,
        },
      });
    }
  }

  console.log('✅ Seed finalizado!');
  console.log('================================================');
  console.log('🔑 IDs PARA O POSTMAN:');
  console.log(`👤 USER ID:            ${user.id}`);
  console.log(`🏰 CAMPAIGN ID:        ${campaign.id}`);
  
  if (mago) console.log(`🧙 CLASSE ID (Mago):   ${mago.id}`);
  if (humano) console.log(`🚶 RAÇA ID (Humano):   ${humano.id}`);
  console.log('================================================');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });