export const getTutors = async () => {
  const res = await fetch('/api/tutors')
  if (!res.ok) throw new Error('Nie udało się pobrać korepetytorów')
  const data = await res.json()
  console.log(data)
  return data
}