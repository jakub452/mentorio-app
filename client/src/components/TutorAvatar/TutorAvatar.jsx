import styles from './TutorAvatar.module.css'

const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('')
}

const TutorAvatar = ({ imageUrl, name, size = 'md' }) => {
  const sizeClass = size === 'lg' ? styles.lg : size === 'sm' ? styles.sm : styles.md

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={`Zdjęcie profilowe: ${name}`}
        className={`${styles.avatarImg} ${sizeClass}`}
      />
    )
  }

  return (
    <div
      className={`${styles.placeholder} ${sizeClass}`}
      role="img"
      aria-label={`Brak zdjęcia dla ${name}`}
      title="Brak zdjęcia"
    >
      <span className={styles.initials}>{getInitials(name)}</span>
      {size !== 'sm' && <span className={styles.noPhotoLabel}>Brak zdjęcia</span>}
    </div>
  )
}

export default TutorAvatar
