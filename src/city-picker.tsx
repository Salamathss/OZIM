import { useState } from 'react'
import { Check, MapPin, Search } from 'lucide-react'
import { cities } from './cities'
import { cityCatalog } from './model'

const options = cities.map((city) => ({ ...city, count: cityCatalog(city.id).length }))
const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[әіңғүұқөһё]/g, (letter) => 'аингуукохе'['әіңғүұқөһё'.indexOf(letter)])
    .trim()

export function CityPicker({
  lang,
  cityId,
  onSelect,
}: {
  lang: number
  cityId: string
  onSelect: (id: string) => void
}) {
  const t = (ru: string, kk: string) => (lang ? kk : ru)
  const [query, setQuery] = useState('')
  const sorted = [...options].sort(
    (a, b) =>
      Number(b.count > 0) - Number(a.count > 0) ||
      a.name[lang].localeCompare(b.name[lang], lang ? 'kk' : 'ru'),
  )
  const results = sorted.filter((city) =>
    [...city.name, ...city.region].some((label) => normalize(label).includes(normalize(query))),
  )

  return (
    <>
      <h2 id="panelTitle">{t('Выбери город', 'Қалаңды таңда')}</h2>
      <label className="field">
        <Search size={21} aria-hidden="true" />
        <input
          type="search"
          aria-label={t('Поиск города', 'Қала іздеу')}
          placeholder={t('Город или область', 'Қала немесе облыс')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <small role="status">
        {t('Города Казахстана', 'Қазақстан қалалары')} · {results.length} / {cities.length}
      </small>
      <div className="city-results">
        {results.map((city) => (
          <button
            className="city-option"
            key={city.id}
            onClick={() => onSelect(city.id)}
            aria-pressed={city.id === cityId}
          >
            <MapPin size={19} aria-hidden="true" />
            <span>
              <strong>{city.name[lang]}</strong>
              <small>{city.region[lang]}</small>
            </span>
            <span className="city-option-count">
              {city.count ? t('Демо · ', 'Демо · ') + city.count : t('Пока пусто', 'Әзірге бос')}
            </span>
            {city.id === cityId && <Check size={18} aria-hidden="true" />}
          </button>
        ))}
        {!results.length && (
          <p>{t('Город не найден. Проверь название.', 'Қала табылмады. Атауын тексер.')}</p>
        )}
      </div>
    </>
  )
}
