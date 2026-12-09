import { useSearchParams } from 'react-router'
import { tutors } from '../../api/fakeApi'
import UserPanelList from './UserPanelList/UserPanelList'
import styles from './UserPage.module.css'

const UserPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedSubject = searchParams.get('przedmiot') || 'Wszystkie'
  const onlyFree = searchParams.get('darmowe') === 'true'
  const query = searchParams.get('szukaj') || ''

  const subjects = [...new Set(tutors.map((t) => t.major))].sort()

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'Wszystkie') {
        next.delete(key)
      } else {
        next.set(key, value)
      }
    })
    setSearchParams(next, { replace: true })
  }

  const normalizedQuery = query.trim().toLowerCase()

  const filteredList = tutors.filter((tutor) => {
    if (selectedSubject !== 'Wszystkie' && tutor.major !== selectedSubject) {
      return false
    }
    if (onlyFree && tutor.price !== 0) {
      return false
    }
    if (normalizedQuery) {
      const haystack = `${tutor.name} ${tutor.title} ${tutor.major} ${tutor.description}`.toLowerCase()
      if (!haystack.includes(normalizedQuery)) {
        return false
      }
    }
    return true
  })

  const hasFilters = selectedSubject !== 'Wszystkie' || onlyFree || query.trim() !== ''

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Lista korepetytorów</h1>
          <p className={styles.subtitle}>
            Wszystkie oferty wczytane z pliku danych (<code>tutors.json</code>). Kliknij wybraną osobę, aby otworzyć jej ekran szczegółów.
          </p>
        </div>
        <p className={styles.counter}>
          Wyświetlono <strong>{filteredList.length}</strong> z {tutors.length}
        </p>
      </div>

      <section className={styles.filtersBar} aria-label="Filtry listy korepetytorów">
        <div className={styles.filterGroup}>
          <label htmlFor="subject-filter" className={styles.label}>
            Przedmiot:
          </label>
          <select
            id="subject-filter"
            name="przedmiot"
            className={styles.select}
            value={selectedSubject}
            onChange={(e) => updateParams({ przedmiot: e.target.value })}
          >
            <option value="Wszystkie">Wszystkie</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="tutor-search" className={styles.label}>
            Szukaj:
          </label>
          <input
            id="tutor-search"
            type="search"
            placeholder="Imię, temat lub przedmiot..."
            className={styles.searchInput}
            value={query}
            onChange={(e) => updateParams({ szukaj: e.target.value })}
          />
        </div>

        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={onlyFree}
            onChange={(e) => updateParams({ darmowe: e.target.checked ? 'true' : '' })}
          />
          <span>Tylko bezpłatne (0 zł/h)</span>
        </label>

        {hasFilters && (
          <button
            type="button"
            className={styles.resetButton}
            onClick={() => setSearchParams({})}
          >
            Wyczyść filtry
          </button>
        )}
      </section>

      {filteredList.length === 0 ? (
        <div className={styles.emptyState}>
          <p>Brak korepetytorów spełniających wybrane kryteria.</p>
          <button
            type="button"
            className={styles.resetButton}
            onClick={() => setSearchParams({})}
          >
            Pokaż wszystkich ({tutors.length})
          </button>
        </div>
      ) : (
        <ul className={styles.list}>
          {filteredList.map((tutor) => (
            <li key={tutor.id}>
              <UserPanelList tutor={tutor} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default UserPage
