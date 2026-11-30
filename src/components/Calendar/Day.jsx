import styles from './Day.module.css'
const Day = ({ time, day, active, onSelect, selectedDate }) => {
    const formatedTime = `${time.toString().slice(0,2)}:${time.toString().slice(2)}`
    const isActive = active.day[day]?.time === time
    const isSelected = selectedDate?.time === time && selectedDate?.day === day && isActive

  return (
    <button type='button' className={`${styles.element} ${isActive ? styles.active : ''} ${isSelected ? styles.selected : ''}`} onClick={onSelect}>{formatedTime}</button>
  )
}

export default Day