export const getTutors = async () => {
  const res = await fetch('/api/tutors')
  if (!res.ok) throw new Error('Nie udało się pobrać korepetytorów')
  const data = await res.json()
  return data
}
export const getTutorById = async (id) => {
  const res = await fetch(`/api/tutor/${id}`)
  if(!res.ok) throw new Error('Nie znaleziono korepetytora')
  const data = await res.json()
  console.log(data[0])
  return data[0]
}