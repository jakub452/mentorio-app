import styles from './Day.module.css'
import { formatTimeValue } from './format'

const Day = ({ time, day, dayLabel, isActive, onSelect, selectedDate }) => {
  const formattedTime = formatTimeValue(time)
  const isSelected =
    isActive && selectedDate?.time === time && selectedDate?.day === day

  return (
    <button
      type="button"
      disabled={!isActive}
      aria-pressed={isSelected}
      aria-label={`${dayLabel} ${formattedTime}${isActive ? ' — dostępny' : ' — niedostępny'}`}
      className={`${styles.element} ${isActive ? styles.active : styles.disabled} ${
        isSelected ? styles.selected : ''
      }`}
      onClick={onSelect}
    >
      {formattedTime}
    </button>
  )
}

export default Day
