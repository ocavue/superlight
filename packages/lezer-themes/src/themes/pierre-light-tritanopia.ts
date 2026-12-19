import { createPierreRules } from '../families/pierre.ts'
import type { LezerTheme } from '../types.ts'

// Copied from https://github.com/pierrecomputer/pierre/blob/027cd280268adf0e6ed63589417fb3e7263781fa/packages/theme/src/roles/tritanopiaLight.ts#L24-L43
export const theme: LezerTheme = {
  name: 'pierre-light-tritanopia',
  displayName: 'Pierre Light Tritanopia',
  type: 'light',
  fg: '#0a0a0a',
  bg: '#ffffff',
  rules: /* @__PURE__ */ createPierreRules({
    comment: '#737373',
    string: '#1e858e',
    number: '#1a85d4',
    keyword: '#a631be',
    regexp: '#1e858e',
    func: '#216cab',
    type: '#bd2e90',
    variable: '#ad4529',
    operator: '#1e858e',
    punctuation: '#636363',
    constant: '#ac741d',
    parameter: '#636363',
    namespace: '#d5512f',
    decorator: '#1a85d4',
    escape: '#1e858e',
    invalid: '#0a0a0a',
    tag: '#d5512f',
    attribute: '#1e858e',
  }),
}
