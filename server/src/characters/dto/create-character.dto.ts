export class CreateCharacterDto {
  name: string;
  classId: string;
  raceId: string;
  playerId: string;
  level?: number;
  campaignId?: string;
  strength?: number;
  dexterity?: number;
  constitution?: number; 
  intelligence?: number;
  wisdom?: number;
  charisma?: number;
  story?: string;
}