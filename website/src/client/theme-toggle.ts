import {
  defineCustomElement,
  defineProps,
  registerCustomElement,
  type HostElement,
} from '@aria-ui/core'

import { getColorScheme, getSystemScheme } from './color-scheme.ts'

function toggleTheme(): void {
  const root = document.documentElement
  const next = getColorScheme() === 'dark' ? 'light' : 'dark'
  if (next === getSystemScheme()) {
    delete root.dataset.theme
    localStorage.removeItem('theme')
  } else {
    root.dataset.theme = next
    localStorage.setItem('theme', next)
  }
}

function syncTheme(event: StorageEvent): void {
  if (event.key !== 'theme') return
  const root = document.documentElement
  if (event.newValue === 'light' || event.newValue === 'dark') {
    root.dataset.theme = event.newValue
  } else {
    delete root.dataset.theme
  }
}

function setupThemeToggle(host: HostElement): void {
  host.addEventListener('click', () => {
    const rect = (host.firstElementChild ?? host).getBoundingClientRect()
    const { style } = document.documentElement
    style.setProperty('--reveal-x', `${rect.left + rect.width / 2}px`)
    style.setProperty('--reveal-y', `${rect.top + rect.height / 2}px`)
    if (document.startViewTransition) {
      document.startViewTransition(toggleTheme)
    } else {
      toggleTheme()
    }
  })
}

class ThemeToggleElement extends defineCustomElement(setupThemeToggle, defineProps({})) {}

registerCustomElement('lg-theme-toggle', ThemeToggleElement)
window.addEventListener('storage', syncTheme)
