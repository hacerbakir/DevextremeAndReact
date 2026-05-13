export type AppModule = 'flights' | 'crews' | 'compensation';

export type Permission =
  | 'flights:read' | 'flights:write' | 'flights:delete'
  | 'crews:read'   | 'crews:write'   | 'crews:delete'
  | 'compensation:read' | 'compensation:write'
  | 'compensation:approve' | 'compensation:delete';

export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
  allowedModules: AppModule[];
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  role: Role;
}

export interface AuthSession {
  user: User;
  accessToken: string;
  expiresAt: number;
}