export interface StripePaymentLog {
    id: number
    code?: number
    userId: number
    createdBy: number
    amount: number
    stripeId?: string
    status: 'Initiated' | 'Failed' | 'Pending' | 'Completed'
    createdAt?: Date
    updatedAt?: Date
}
