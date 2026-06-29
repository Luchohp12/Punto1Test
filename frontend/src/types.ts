export interface University {
  id: string;
  name: string;
}

export interface Program {
  id: string;
  name: string;
  durationMonths: number;
  cost: string | number;
  university: University;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: 'Bearer';
  expiresIn: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
}
