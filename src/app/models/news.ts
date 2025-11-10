export interface News {
    id: number
    title: string
    content: string
    status?: 'Active' | 'Inactive'
    deleteStatus?: 'available' | 'deleted'
    createdAt?: Date
    updatedAt?: Date
}
