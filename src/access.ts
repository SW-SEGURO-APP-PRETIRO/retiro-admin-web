export type AdminRole = 'ADMIN_SISTEMA' | 'ADMIN_ESCOLAR'

export function portalAccess(role: AdminRole | null, required: AdminRole) {
  if (!role) return '/ingreso'
  if (role !== required) return '/403'
  return true
}
