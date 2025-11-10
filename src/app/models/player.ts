export interface Player {
    id: number
    nameEn: string
    nameFr: string
    nameSp: string
    nameDe: string
    nameIt: string
    sports: object
    dob: Date
    status?: 'Active' | 'Inactive'
    deleteStatus?: 'available' | 'deleted'
    createdAt?: Date
    updatedAt?: Date
}
