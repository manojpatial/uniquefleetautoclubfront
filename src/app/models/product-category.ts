export interface ProductCategory {
    id: number
    nameEn: string
    nameFr: string
    nameSp: string
    nameDe: string
    nameIt: string
    status?: 'Active' | 'Inactive'
    deleteStatus?: 'available' | 'deleted'
    createdAt?: Date
    updatedAt?: Date
}
