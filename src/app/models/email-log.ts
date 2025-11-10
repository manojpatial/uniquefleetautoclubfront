export interface EmailLog {
    id: number
    body: string
    webhookData?: Object
    userId: number
    email: string
    emailStatus: 'Pending' | 'Failed' | 'Deliveried'
    mailgunId?: string
    createdAt?: Date
    updatedAt?: Date
}
