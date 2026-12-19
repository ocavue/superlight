import * as stylex from '@stylexjs/stylex'

import { media } from '../styles/media.stylex.ts'
import {
  colors,
  fontSizes,
  fontWeights,
  motion,
  radii,
  shadows,
  sizes,
  space,
} from '../styles/tokens.stylex.ts'

export const docsNavStyles = stylex.create({
  button: {
    display: {
      default: 'inline-flex',
      [media.lg]: 'none',
    },
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: space.sm,
    height: sizes.control,
    paddingInline: space.md,
    borderWidth: sizes.hairline,
    borderStyle: 'solid',
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    cursor: 'pointer',
  },
  nav: {
    display: {
      default: 'none',
      ':popover-open': 'flex',
      [media.lg]: 'flex',
    },
    flexDirection: 'column',
    flexShrink: 0,
    gap: space.xl,
    position: {
      default: 'fixed',
      [media.lg]: 'sticky',
    },
    positionAnchor: 'auto',
    top: {
      default: `calc(anchor(bottom) + ${space.sm})`,
      [media.lg]: sizes.header,
    },
    bottom: 'auto',
    insetInlineStart: {
      default: space.page,
      [media.lg]: 'auto',
    },
    insetInlineEnd: 'auto',
    width: sizes.sidebar,
    maxHeight: {
      default: '60dvh',
      [media.lg]: `calc(100dvh - ${sizes.header})`,
    },
    margin: 0,
    paddingBlock: {
      default: space.lg,
      [media.lg]: space.xxl,
    },
    paddingInline: {
      default: space.sm,
      [media.lg]: 0,
    },
    overflowY: 'auto',
    borderWidth: {
      default: sizes.hairline,
      [media.lg]: 0,
    },
    borderStyle: 'solid',
    borderColor: colors.border,
    borderRadius: {
      default: radii.lg,
      [media.lg]: 0,
    },
    backgroundColor: {
      default: colors.surface,
      [media.lg]: 'transparent',
    },
    color: colors.text,
    boxShadow: {
      default: shadows.lg,
      [media.lg]: 'none',
    },
  },
  group: {
    display: 'flex',
    flexDirection: 'column',
    gap: space.xs,
  },
  groupTitle: {
    margin: 0,
    paddingInline: space.md,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: space.xxs,
    margin: 0,
    padding: 0,
    listStyle: 'none',
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    minHeight: sizes.control,
    paddingInline: space.md,
    borderRadius: radii.md,
    color: {
      default: colors.textMuted,
      ':hover:not([aria-current])': colors.text,
      ':is([aria-current])': colors.accent,
    },
    backgroundColor: {
      default: 'transparent',
      ':hover:not([aria-current])': colors.surfaceHover,
      ':is([aria-current])': colors.accentSoft,
    },
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    textDecorationLine: 'none',
    transitionProperty: 'color, background-color',
    transitionDuration: motion.fast,
  },
})
