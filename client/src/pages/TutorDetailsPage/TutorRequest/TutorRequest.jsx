import { useEffect, useRef, useState } from 'react'
import { Check, Send, X } from 'lucide-react'
import TutorAvatar from '../../../components/TutorAvatar/TutorAvatar'
import Calendar from '../../../components/Calendar/Calendar'
import { formatDayLabel, formatTimeValue } from '../../../components/Calendar/format'
import { handleError } from '../../../utils/handleError'
import styles from './TutorRequest.module.css'

const TutorRequest = ({ tutor, selectedDate, setSelectedDate, onClose }) => {
  const dialogRef = useRef(null)
  const descriptionRef = useRef(null)
  const [mode, setMode] = useState('online')
  const [duration, setDuration] = useState('60')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  const close = () => dialogRef.current.close()

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) close()
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!description.trim()) {
      handleError(descriptionRef, 'Napisz, z czym potrzebujesz pomocy')
      descriptionRef.current.focus()
      return
    }

    setSubmitted(true)
  }

  const slotLabel = selectedDate
    ? `${formatDayLabel(selectedDate.day)}, godz. ${formatTimeValue(selectedDate.time)}`
    : 'nie wybrano'

  return (
    <dialog
      ref={dialogRef}
      className={styles.request}
      aria-labelledby="request-title"
      onClose={() => onClose(submitted)}
      onMouseDown={handleBackdrop}
    >
      <div className={styles.requestCard}>
        <button type="button" className={styles.closeButton} aria-label="Zamknij" onClick={close}>
          <X size={20} />
        </button>

        <header className={styles.header}>
          <h2 id="request-title" className={styles.title}>Poproś o spotkanie</h2>
          {!submitted && <p className={styles.subTitle}>Pola * są obowiązkowe</p>}
        </header>

        <div className={styles.tutor}>
          <TutorAvatar imageUrl={tutor.imageUrl} name={tutor.name} size="sm" />
          <div>
            <p className={styles.name}>{tutor.name}</p>
            <p className={styles.price}>{`${tutor.price} zł/h`}</p>
          </div>
          <p className={styles.major}>
            Przedmiot: <strong>{tutor.major}</strong>
          </p>
        </div>

        {submitted ? (
          <>
            <div className={styles.confirmation} role="status">
              <p className={styles.confirmationTitle}>
                <Check size={20} /> Przygotowano prośbę o spotkanie (podgląd K2)
              </p>
              <p>
                Forma: <strong>{mode === 'online' ? 'Online' : 'Stacjonarnie'}</strong> · Czas:{' '}
                <strong>{duration} min</strong> · Termin: <strong>{slotLabel}</strong>
              </p>
            </div>
            <button type="button" autoFocus className={styles.submit} onClick={close}>
              Zamknij
            </button>
          </>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <p className={styles.label}>
                Termin: <span className={styles.slot}>{slotLabel}</span>
              </p>
              <Calendar id={tutor.id} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
            </div>

            <div className={styles.row}>
              <fieldset>
                <legend className={styles.label}>Forma zajęć *</legend>
                <div className={styles.modes}>
                  <label className={styles.mode}>
                    <input
                      type="radio"
                      name="mode"
                      value="online"
                      checked={mode === 'online'}
                      onChange={(e) => setMode(e.target.value)}
                    />
                    Online
                  </label>
                  <label className={styles.mode}>
                    <input
                      type="radio"
                      name="mode"
                      value="irl"
                      checked={mode === 'irl'}
                      onChange={(e) => setMode(e.target.value)}
                    />
                    Stacjonarnie
                  </label>
                </div>
              </fieldset>

              <div className={styles.field}>
                <label htmlFor="request-duration" className={styles.label}>Czas trwania *</label>
                <select
                  id="request-duration"
                  className={styles.control}
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                >
                  <option value="45">45 min</option>
                  <option value="60">60 min</option>
                  <option value="90">90 min</option>
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="request-description" className={styles.label}>
                Z czym potrzebujesz pomocy? *
              </label>
              <textarea
                ref={descriptionRef}
                id="request-description"
                rows={4}
                required
                placeholder="Np. pochodne funkcji złożonych, zadania na kolokwium"
                className={`${styles.control} ${styles.textarea}`}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button type="submit" className={styles.submit}>
              Wyślij <Send size={18} />
            </button>
          </form>
        )}
      </div>
    </dialog>
  )
}

export default TutorRequest
