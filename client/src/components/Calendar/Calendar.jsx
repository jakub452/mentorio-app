import { useEffect, useState } from 'react'
import styles from './Calendar.module.css'
import Day from './Day'
import { DAYS, TIMES } from './format'
import { getSlotsByTutorId } from '../../api/tutorsApi'

const Calendar = ({ id, selectedDate, setSelectedDate }) => {
  const [slots, setSlots] = useState([])

  useEffect(() => {
    let ignore = false
    getSlotsByTutorId(id)
      .then((data) => {
        if (!ignore) setSlots(data)
      })
      .catch((err) => {
        console.error(err)
        if (!ignore) setSlots([])
      })
    return () => {
      ignore = true
    }
  }, [id])

  const slotMap = new Map(slots.map((slot) => [`${slot.day}-${slot.time}`, slot]))
  const times = [...new Set([...TIMES, ...slots.map((slot) => slot.time)])].sort((a, b) => a - b)

  return (
    <div className={styles.calendar} role="group" aria-label="Dostępne terminy zajęć">
      <div className={styles.header}>
        {DAYS.map((day) => (
          <p key={day.key} className={styles.dayHeader}>
            {day.label}
          </p>
        ))}
      </div>
      <div className={styles.grid}>
        {DAYS.map((day) => (
          <div className={styles.column} key={day.key}>
            {times.map((time) => {
              const slot = slotMap.get(`${day.key}-${time}`)
              return (
                <Day
                  key={`${day.key}-${time}`}
                  time={time}
                  day={day.key}
                  dayLabel={day.label}
                  isActive={Boolean(slot)}
                  selectedDate={selectedDate}
                  onSelect={() => setSelectedDate(slot)}
                />
              )
            })}
          </div>
        ))}
      </div>
      <div className={styles.legend}>
        <span className={styles.legendItem}>
          <span className={`${styles.swatch} ${styles.swatchAvailable}`} /> Dostępny termin
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.swatch} ${styles.swatchSelected}`} /> Wybrany termin
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.swatch} ${styles.swatchUnavailable}`} /> Niedostępny
        </span>
      </div>
    </div>
  )
}

export default Calendar
