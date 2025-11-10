import { JerseyKitType } from "./jersey-kit-type"

export interface JerseyKitStyle {
    id: number
    name: string
    jersyKitType:JerseyKitType
    status?: 'Active' | 'Inactive'
    deleteStatus?: 'available' | 'deleted'
    createdAt?: Date
    updatedAt?: Date
}
