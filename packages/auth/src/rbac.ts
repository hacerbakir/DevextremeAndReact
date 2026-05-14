import type { Permission, AppModule, User, Role } from '@repo/types';

export function hasPermission(user: User, permission: Permission): boolean {
  return user.role.permissions.includes(permission);
}

export function canAccessModule(user: User, module: AppModule): boolean {
  return user.role.allowedModules.includes(module);
}

export function hasAllPermissions(user: User, permissions: Permission[]): boolean {
  return permissions.every((p) => hasPermission(user, p));
}

export function hasAnyPermission(user: User, permissions: Permission[]): boolean {
  return permissions.some((p) => hasPermission(user, p));
}

export const ROLES = {
  SUPER_ADMIN: {
    id: 'super_admin',
    name: 'Super Admin',
    permissions: [
      'flights:read', 'flights:write', 'flights:delete',
      'crews:read', 'crews:write', 'crews:delete',
      'compensation:read', 'compensation:write',
      'compensation:approve', 'compensation:delete',
    ] as Permission[],
    allowedModules: ['flights', 'crews', 'compensation'] as AppModule[],
  },
  FLIGHT_MANAGER: {
    id: 'flight_manager',
    name: 'Uçuş Yöneticisi',
    permissions: [
      'flights:read', 'flights:write',
      'crews:read',
    ] as Permission[],
    allowedModules: ['flights', 'crews'] as AppModule[],
  },
  CREW_MANAGER: {
    id: 'crew_manager',
    name: 'Ekip Yöneticisi',
    permissions: [
      'crews:read', 'crews:write',
      'flights:read',
    ] as Permission[],
    allowedModules: ['crews', 'flights'] as AppModule[],
  },
  COMPENSATION_AGENT: {
    id: 'compensation_agent',
    name: 'Tazminat Uzmanı',
    permissions: [
      'compensation:read', 'compensation:write',
      'flights:read',
    ] as Permission[],
    allowedModules: ['compensation', 'flights'] as AppModule[],
  },
  COMPENSATION_APPROVER: {
    id: 'compensation_approver',
    name: 'Tazminat Onaylayıcı',
    permissions: [
      'compensation:read', 'compensation:write', 'compensation:approve',
      'flights:read',
    ] as Permission[],
    allowedModules: ['compensation', 'flights'] as AppModule[],
  },
  VIEWER: {
    id: 'viewer',
    name: 'İzleyici',
    permissions: [
      'flights:read', 'crews:read', 'compensation:read',
    ] as Permission[],
    allowedModules: ['flights', 'crews', 'compensation'] as AppModule[],
  },
} satisfies Record<string, Role>;