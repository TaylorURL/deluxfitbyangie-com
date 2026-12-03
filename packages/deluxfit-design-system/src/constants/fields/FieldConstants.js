/**
 * The shared look of every field. Two values matter: the field background
 * (`--df-field`) differs from the panel behind it so the field reads as
 * somewhere to type, and the text is 16px at every size because iOS zooms the
 * page on focus below that.
 */
export const FIELD_SURFACE = [
  'w-full rounded-df-sm border bg-df-field text-[16px] text-df-text',
  'placeholder:text-df-text-muted',
  'transition-[background-color,border-color,box-shadow] duration-df-fast ease-df-out',
  'disabled:cursor-not-allowed disabled:bg-df-surface-2 disabled:text-df-text-faint',
].join(' ')

/** Resting and hover edges, and the edge an invalid field keeps instead. */
export const FIELD_EDGE = {
  true: 'border-df-danger',
  false: 'border-df-border-input hover:border-df-border-hover hover:bg-df-field-hover',
}

/** Heights from the control-height tokens, so a field lines up with the button beside it. */
export const FIELD_HEIGHT = {
  sm: 'h-df-control-sm',
  md: 'h-df-control',
  lg: 'h-df-control-lg',
}
