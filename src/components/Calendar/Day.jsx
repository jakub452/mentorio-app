import styles from './Day.module.css'
const Day = ({ time, day, active, onSelect, selected }) => {
    const self = {time, day}
    const formatedTime = `${time.toString().slice(0,2)}:${time.toString().slice(2)}`
    const isActive = active.day[day]?.time === time
    const isSelected = selected?.time === time && selected?.day === day && isActive
  return (
    <button className={`${styles.element} ${isActive ? styles.active : ''} ${isSelected ? styles.selected : ''}`} onClick={onSelect}>{formatedTime}</button>
  )
}

export default Day