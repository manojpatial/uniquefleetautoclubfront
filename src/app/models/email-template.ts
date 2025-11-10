export interface EmailTemplate {
    id: number
    emailSubject: string
    emailBody: string
    emailType: string
    status: 'Active' | 'Inactive'
    createdAt?: Date
    updatedAt?: Date
}
    