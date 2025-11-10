import { User } from './user';
export interface Login {
    data : User | null;
    msg ?: string;
    errors ?: {       
        general: string
    }
    success: boolean;
}
  