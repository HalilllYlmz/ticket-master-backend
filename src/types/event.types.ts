export interface CreateEventDto {
    name: string;
    description?: string;
    date: string;
    location: string;
    price: number;
    totalTickets: number;
}

