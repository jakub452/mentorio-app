import styles from './Calendar.module.css'
import Day from './Day'
import { DAYS, TIMES } from './format'

const Calendar = ({ active, selectedDate, setSelectedDate }) => {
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
            {TIMES.map((time) => {
              const isActive = active?.day?.[day.key]?.time === time
              return (
                <Day
                  key={`${day.key}-${time}`}
                  time={time}
                  day={day.key}
                  dayLabel={day.label}
                  isActive={isActive}
                  selectedDate={selectedDate}
                  onSelect={() => {
                    if (isActive && setSelectedDate) {
                      setSelectedDate({ time, day: day.key })
                    }
                  }}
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
