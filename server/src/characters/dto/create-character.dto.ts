export class CreateCharacterDto {
  name: string;
  class: string;
  playerId: string;
  level?: number;
  strength?: number;
  dexterity?: number;
  campaignId?: string;
}
