import { createPierreRules } from '../families/pierre.ts'
import type { LezerTheme } from '../types.ts'

// Copied from https://github.com/pierrecomputer/pierre/blob/027cd280268adf0e6ed63589417fb3e7263781fa/packages/theme/src/roles/protanDeutanLight.ts#L35-L54
export const theme: LezerTheme = {
  name: 'pierre-light-protanopia-deuteranopia',
  displayName: 'Pierre Light Protanopia & Deuteranopia',
  type: 'light',
  fg: '#0a0a0a',
  bg: '#ffffff',
  rules: /* @__PURE__ */ createPierreRules({
    comment: '#737373',
    string: '#215584',
    number: '#2182a1',
    keyword: '#8836c7',
    regexp: '#2182a1',
    func: '#5731a7',
    type: '#a631be',
    variable: '#ac6023',
    operator: '#2182a1',
    punctuation: '#636363',
    constant: '#ac741d',
    parameter: '#636363',
    namespace: '#ac741d',
    decorator: '#216cab',
    escape: '#1e858e',
    invalid: '#0a0a0a',
    tag: '#ac6023',
    attribute: '#ac741d',
  }),
}
