export const coerceString = (value: string) => {
  if (value === 'true') return true
  if (value === 'false') return false
  if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(value)) {
    const number = Number(value)
    if (Number.isFinite(number)) return number
  }
  return undefined
}
