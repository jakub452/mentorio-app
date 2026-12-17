import rawTutors from '../data/tutors.json'
import rawMeetings from '../data/meetings.json'

const avatarModules = import.meta.glob('../assets/avatars/*.svg', {
  eager: true,
  import: 'default',
})

export const resolveAvatar = (fileName) => {
  if (!fileName) return null
  const entry = Object.entries(avatarModules).find(([path]) => path.endsWith(`/${fileName}`))
  return entry ? entry[1] : null
}

export const tutors = rawTutors.map((tutor) => ({
  ...tutor,
  imageUrl: resolveAvatar(tutor.image),
}))

export const fakeApi = tutors

export const getTutorById = (id) =>
  tutors.find((tutor) => String(tutor.id) === String(id)) ?? null

export const getMyMeetings = () => rawMeetings
