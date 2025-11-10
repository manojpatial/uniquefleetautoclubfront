export interface SmsLog {
    id: number
    phoneNumber: string
    body: string
    smsStatus: 'Deliveried' | 'Failed' | 'Pending'
    sentType: 'Sent' | 'Received'
    studentId: number
    readStatus: number
    twilioId?: number
    createdAt?: Date
    updatedAt?: Date
}
