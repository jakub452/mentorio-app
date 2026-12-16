import { resolveAvatar } from './fakeApi'
import { DAYS } from '../components/Calendar/format'

const WEEK = ['nd', 'pon', 'wt', 'sr', 'cz', 'pia', 'so']

const parseDay = (value) => {
  if (DAYS.some((day) => day.key === value)) return value
  if (!Number.isNaN(Number(value))) return WEEK[Number(value) % 7]
  return WEEK[new Date(value).getDay()]
}

const parseTime = (value) => {
  if (typeof value === 'number') return value < 100 ? value * 100 : value
  const text = String(value)
  if (text.includes('T')) {
    const date = new Date(text)
    return date.getHours() * 100 + date.getMinutes()
  }
  return Number(text.replace(':', '').slice(0, 4))
}

const toSlot = (row) => {
  const start = row.starts_at ?? row.start_at ?? row.start_time ?? row.time ?? row.hour
  const day = row.day ?? row.weekday ?? row.day_of_week ?? row.slot_date ?? row.date ?? start
  return { id: row.id, day: parseDay(day), time: parseTime(start) }
}

export const getTutors = async () => {
  const res = await fetch('/api/tutors')
  if (!res.ok) throw new Error('Nie udało się pobrać korepetytorów')
  const data = await res.json()
  return data
}
export const getTutorById = async (id) => {
  const res = await fetch(`/api/tutor/${id}`)
  if (!res.ok) throw new Error('Nie znaleziono korepetytora')
  const data = await res.json()
  return { ...data, price: Number(data.price), imageUrl: resolveAvatar(data.image) }
}
export const getSlotsByTutorId = async (id) => {
  const res = await fetch(`/api/slots/${id}`)
  if (!res.ok) throw new Error('Błąd podczas pobierania wolnych miejsc')
  const data = await res.json()
  return data.map(toSlot).filter((slot) => slot.day && !Number.isNaN(slot.time))
}