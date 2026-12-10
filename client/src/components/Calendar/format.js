export const TIMES = [1400, 1600, 1800, 2000]
export const DAYS = [
  { key: 'pon', label: 'Pon' },
  { key: 'wt', label: 'Wt' },
  { key: 'sr', label: 'Śr' },
  { key: 'cz', label: 'Czw' },
  { key: 'pia', label: 'Pt' },
  { key: 'so', label: 'Sob' },
  { key: 'nd', label: 'Ndz' },
]

export const formatDayLabel = (dayKey) =>
  DAYS.find((d) => d.key === dayKey)?.label || dayKey

export const formatTimeValue = (time) => {
  if (!time && time !== 0) return ''
  const str = String(time).padStart(4, '0')
  return `${str.slice(0, 2)}:${str.slice(2)}`
}
