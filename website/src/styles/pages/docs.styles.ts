import * as stylex from '@stylexjs/stylex'

import { media } from '../media.stylex.ts'
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  radii,
  sizes,
  space,
} from '../tokens.stylex.ts'

export const docsStyles = stylex.create({
  page: {
    display: 'flex',
    flexDirection: {
      default: 'column',
      [media.lg]: 'row',
    },
    alignItems: {
      default: 'stretch',
      [media.lg]: 'flex-start',
    },
    gap: {
      default: space.lg,
      [media.lg]: space.xxxl,
    },
    width: '100%',
    maxWidth: sizes.content,
    marginInline: 'auto',
    paddingInline: space.page,
    paddingBlockStart: {
      default: space.lg,
      [media.lg]: 0,
    },
  },
  main: {
    flexGrow: 1,
    minWidth: 0,
    maxWidth: sizes.article,
    paddingBlockStart: {
      default: 0,
      [media.lg]: space.xxl,
    },
    paddingBlockEnd: space.huge,
  },
  title: {
    margin: 0,
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacings.tight,
  },
  copy: {
    position: 'absolute',
    top: space.sm,
    insetInlineEnd: space.sm,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
  },
  prose: {
    display: 'block',
    '--prose-text': colors.text,
    '--prose-muted': colors.textMuted,
    '--prose-accent': colors.accent,
    '--prose-danger': colors.danger,
    '--prose-border': colors.border,
    '--prose-surface': colors.surface,
    '--prose-sunken': colors.surfaceSunken,
    '--prose-mono': fonts.mono,
    '--prose-small': fontSizes.sm,
    '--prose-h2': fontSizes.xl,
    '--prose-h3': fontSizes.lg,
    '--prose-code-line': lineHeights.code,
    '--prose-radius-sm': radii.sm,
    '--prose-radius-lg': radii.lg,
    '--prose-gap-xs': space.xs,
    '--prose-gap-sm': space.sm,
    '--prose-gap': space.lg,
    '--prose-gap-lg': space.xxl,
    '--prose-control': sizes.control,
    '--prose-hairline': sizes.hairline,
    '--prose-ring': sizes.ring,
    '--prose-tab': sizes.tab,
  },
})
