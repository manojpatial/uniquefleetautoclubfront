export interface Squad {
  id: number;
  nameEn: string;
  nameFr: string;
  nameSp: string;
  nameDe: string;
  nameIt: string;
  regionOne: string;
  regionTwo: string;
  colorCodeOne: string;
  colorCodeTwo: string;
  deleteStatus?: 'available' | 'deleted';
  createdAt?: Date;
  updatedAt?: Date;
}
