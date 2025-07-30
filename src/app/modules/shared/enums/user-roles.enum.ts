export enum UserRole {
  ADMIN = 'admin',
  MODERATOR = 'moderator',
  OWNER = 'owner',
  RENTER = 'renter'
}

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN]: 'Administrator',
  [UserRole.MODERATOR]: 'Moderator',
  [UserRole.OWNER]: 'Equipment Owner',
  [UserRole.RENTER]: 'Equipment Renter'
};

export const USER_ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  [UserRole.ADMIN]: 'Full system access and control',
  [UserRole.MODERATOR]: 'Can moderate content and manage disputes',
  [UserRole.OWNER]: 'Can list and manage equipment for rent',
  [UserRole.RENTER]: 'Can browse and rent equipment'
};

export const USER_ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  [UserRole.ADMIN]: [
    'manage_users',
    'manage_equipment',
    'manage_bookings',
    'manage_system',
    'view_analytics',
    'moderate_content',
    'manage_disputes',
    'access_admin_panel'
  ],
  [UserRole.MODERATOR]: [
    'moderate_content',
    'manage_disputes',
    'view_reports',
    'manage_equipment_approvals',
    'view_analytics'
  ],
  [UserRole.OWNER]: [
    'create_equipment',
    'edit_own_equipment',
    'delete_own_equipment',
    'view_own_bookings',
    'manage_own_profile',
    'view_own_analytics'
  ],
  [UserRole.RENTER]: [
    'browse_equipment',
    'create_bookings',
    'manage_own_bookings',
    'manage_own_profile',
    'leave_reviews'
  ]
}; 