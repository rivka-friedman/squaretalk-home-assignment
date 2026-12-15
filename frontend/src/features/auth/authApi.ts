
import { apiRequest } from '../../api';

export interface LoginResponse {
    token: string;
    user: {
        id: number;
        name: string;
        email: string;
    };
}

export async function login(
    email: string,
    password: string,
): Promise<LoginResponse> {
    return apiRequest<LoginResponse>('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });
}
