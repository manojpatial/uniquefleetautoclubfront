export interface Services {
    id: number;
    name: string;
    status: string;
    created_at: string;
    updated_at: string;
  }
  
export interface ServicesResponse {
    success: boolean;
    data: Services[];
    msg: string;
}
