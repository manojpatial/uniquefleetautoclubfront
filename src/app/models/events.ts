export interface Events {
    id: number
    title: string
    content: string
    startDate: Date
    endDate: Date
    status?: 'Active' | 'Inactive'
    teamIds: any
}