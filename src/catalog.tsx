import { useState } from 'react'
import { ArrowUpRight, CalendarDays, ChevronDown, MapPin, Search, ShieldCheck } from 'lucide-react'
import { cityCatalog, findVenues, rule, spaces, type Venue } from './model'
import type { getCity } from './cities'
import './catalog.css'

type CatalogProps = {
  lang: number
  age: number
  city: NonNullable<ReturnType<typeof getCity>>
  onCityChange: () => void
  onAgeChange: (age: number) => void
  onChoose: (venue: Venue) => void
}

const accessLabels = [
  ['Можно самостоятельно', 'Өз бетіңмен баруға болады'],
  ['С согласия родителя', 'Ата-ананың келісімімен'],
  ['С наставником', 'Тәлімгермен бірге'],
]

export function Catalog({ lang, age, city, onCityChange, onAgeChange, onChoose }: CatalogProps) {
  const t = (ru: string, kk: string) => (lang ? kk : ru)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const cityVenues = cityCatalog(city.id)
  const cityHasVenues = cityVenues.length > 0
  const results = findVenues(city.id, query).filter((space) => !category || space.kind === category)

  function resetFilters() {
    setQuery('')
    setCategory('')
  }

  return (
    <section className="catalog" id="catalog" aria-labelledby="catalog-heading">
      <div className="wrap">
        <div className="catalog-heading">
          <div>
            <button
              className="catalog-location"
              onClick={onCityChange}
              aria-label={t('Сменить город', 'Қаланы ауыстыру') + ' · ' + city.name[lang]}
            >
              <MapPin size={17} aria-hidden="true" />
              {city.name[lang]}
              <ChevronDown size={15} aria-hidden="true" />
            </button>
            <h2 id="catalog-heading">{t('Каталог площадок', 'Алаңдар каталогы')}</h2>
          </div>
          <p className="catalog-note">
            {t(
              'Демо-каталог. Адреса, площадки и расписание приведены для примера.',
              'Демо-каталог. Мекенжайлар, алаңдар мен кесте мысал ретінде берілген.',
            )}
          </p>
        </div>

        <div className="catalog-tools">
          <label className="field catalog-search">
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              aria-label={t('Поиск площадок', 'Алаңдарды іздеу')}
              placeholder={t('Идея, оборудование или адрес', 'Идея, жабдық немесе мекенжай')}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="catalog-age">
            <span>{t('Мой возраст', 'Менің жасым')}</span>
            <select value={age} onChange={(event) => onAgeChange(Number(event.target.value))}>
              {[15, 16, 17].map((value) => (
                <option key={value} value={value}>
                  {value} {t('лет', 'жас')}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </label>
        </div>

        <div
          className="catalog-filters"
          role="group"
          aria-label={t('Категории площадок', 'Алаң санаттары')}
        >
          <button type="button" aria-pressed={category === ''} onClick={() => setCategory('')}>
            {t('Все площадки', 'Барлық алаңдар')}
          </button>
          {spaces
            .filter((space) => cityVenues.some((venue) => venue.kind === space.id))
            .map((space) => (
              <button
                key={space.id}
                type="button"
                aria-pressed={category === space.id}
                onClick={() => setCategory(category === space.id ? '' : space.id)}
              >
                {space.category[lang]}
              </button>
            ))}
        </div>

        <p className="catalog-count" role="status">
          {t('Найдено площадок', 'Табылған алаңдар')} · {results.length}
        </p>
        {results.length > 0 ? (
          <div className="catalog-grid">
            {results.map((space) => {
              const access = rule(space, age)
              return (
                <article className="catalog-card" key={space.id}>
                  <div className="catalog-photo">
                    <img src={'/photos/' + space.photo + '.webp'} alt="" loading="lazy" />
                    <span>{space.category[lang]}</span>
                  </div>
                  <div className="catalog-card-body">
                    <h3>{space.title[lang]}</h3>
                    <p className="venue-name">{space.name}</p>
                    <p className="catalog-equipment">{space.equipment[lang]}</p>
                    <p className="catalog-address">
                      <MapPin size={15} aria-hidden="true" /> {space.address[lang]}
                    </p>
                    <p className={'catalog-access access-' + access}>
                      <ShieldCheck size={17} aria-hidden="true" /> {accessLabels[access][lang]}
                    </p>
                    <button
                      className="catalog-choose"
                      aria-label={
                        t('Выбрать время · ', 'Уақыт таңдау · ') + space.title[lang] + ' · ' + space.name
                      }
                      onClick={() => onChoose(space)}
                    >
                      <CalendarDays size={18} aria-hidden="true" />
                      {t('Выбрать время', 'Уақыт таңдау')}
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="catalog-empty">
            <Search size={26} aria-hidden="true" />
            <h3>
              {cityHasVenues
                ? t('Площадки не найдены', 'Алаң табылмады')
                : t('В этом городе пока нет площадок', 'Бұл қалада әзірге алаң жоқ')}
            </h3>
            <p>
              {cityHasVenues
                ? t(
                    'Попробуй другой запрос или открой весь каталог.',
                    'Басқа сөзді іздеп көр немесе толық каталогты аш.',
                  )
                : t('Выбери город с демо-площадками.', 'Демо алаңдары бар қаланы таңда.')}
            </p>
            <button
              className="btn white"
              type="button"
              onClick={cityHasVenues ? resetFilters : onCityChange}
            >
              {cityHasVenues
                ? t('Сбросить фильтры', 'Сүзгілерді тазарту')
                : t('Выбрать город', 'Қала таңдау')}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
