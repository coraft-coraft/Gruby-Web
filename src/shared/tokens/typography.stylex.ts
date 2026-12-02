import * as stylex from '@stylexjs/stylex'

export const fontFamily = stylex.defineVars({
  pretendard:
    "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', sans-serif",
})

export const fontWeight = stylex.defineVars({
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
})

export const fontSize = stylex.defineVars({
  display: '56px',
  headline1: '40px',
  headline2: '28px',
  title: '20px',
  bodyLarge: '16px',
  body: '14px',
  caption: '12px',
  overline: '11px',
})

export const lineHeight = stylex.defineVars({
  normal: 'normal',
  body: '160%',
})

export const letterSpacing = stylex.defineVars({
  display: '-2px',
  headline1: '-1px',
  normal: '0px',
  overline: '2.5px',
})
