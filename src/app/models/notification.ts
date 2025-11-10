import { User } from './user'
export interface Notification {
    id: number
    userId: number
    title?: string
    body?: any
    type?: string
    url?: string
    status: 'Pending' | 'Failed' | 'Deliveried'
    User?: User
    createdAt?: Date
    updatedAt?: Date
}
