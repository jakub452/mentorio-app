import { useEffect, useState } from 'react';
import styles from './Calendar.module.css'
import Day from './Day'
const Calendar = ({ active, selectedDate, setSelectedDate }) => {

  const times = [1400, 1600, 1800, 2000];
  const days = ["pon", "wt", "sr", "cz", "pia", "so", "nd"]



  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <p>Pon</p>
        <p>Wt</p>
        <p>Śr</p>
        <p>Czw</p>
        <p>Pi</p>
        <p>Sob</p>
        <p>Nie</p>
      </div>
      <div className={styles.days}>
        {
          days.map((day, i) => (
            <div className={`${styles.times}`} key={i}>
              {
                times.map((time, i) => (
                  <Day time={time} key={i} day={day} active={active} onSelect={() => {if(active.day[day]?.time === time) setSelectedDate({ time, day })}} selectedDate={selectedDate} />
                ))
              }
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Calendar