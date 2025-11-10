export interface Competition {
    id: number
    nameEn: string
    nameFr: string
    nameSp: string
    nameDe: string
    nameIt: string
    sports: object
    status?: 'Active' | 'Inactive'
    deleteStatus?: 'available' | 'deleted'
    createdAt?: Date
    updatedAt?: Date
}
