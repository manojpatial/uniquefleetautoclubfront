export interface Transaction {
    id: number
    userId: number
    dated: Date
    description: string
    amount: number
    createdBy: number
    paymentMethod: 'card' | 'cash' | 'check'
    deleteStatus?: 'available' | 'deleted'
    status?: 'processed' | 'pending'
    transactionType?: 'card' | 'cash' | 'wallet'
    createdAt?: Date
    updatedAt?: Date
}
