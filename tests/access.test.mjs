import test from 'node:test'
import assert from 'node:assert/strict'
import { portalAccess } from '../src/access.ts'

for (const role of ['ADMIN_ESCOLAR', 'ADMIN_SISTEMA']) {
  test('sin sesión se solicita ingreso en ' + role, () => assert.equal(portalAccess(null, role), '/ingreso'))
  test('acceso al portal propio de ' + role, () => assert.equal(portalAccess(role, role), true))
  const other = role === 'ADMIN_ESCOLAR' ? 'ADMIN_SISTEMA' : 'ADMIN_ESCOLAR'
  test('se deniega el portal ajeno a ' + role, () => assert.equal(portalAccess(role, other), '/403'))
}
