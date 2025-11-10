export interface InstructorAvailableSlot {
    id: number
    instructorId: number
    weekDay: number
    startTime: string
    endTime: string,
    title: string,
    classId: number,
    scheduleColor:string,
    deleteStatus?: 'available' | 'deleted'
    course: Course
    students: StudentJoinedClass
    secondaryClassId?:number
    makeupClassDate?: Date
    classType?: string
    class?:ClassManager
    classSubType? : string
    created_at?: Date
    updated_at?: Date
    instructor: Instructor
    additionalschedules: Array<ClassAdditionalSchedule>
    classCapacity: number
    day: number
    type: string
}
