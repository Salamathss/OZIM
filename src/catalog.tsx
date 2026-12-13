import { useState } from 'react'
import { ArrowUpRight, CalendarDays, ChevronDown, MapPin, Search, ShieldCheck } from 'lucide-react'
import { findSpaces, rule, spaces, type Space } from './model'
import './catalog.css'

type CatalogProps = {
  lang: number
  age: number
  onAgeChange: (age: number) => void
  onChoose: (space: Space) => void
}

const accessLabels = [
  ['Можно самостоятельно', 'Өз бетіңмен баруға болады'],
  ['С согласия родителя', 'Ата-ананың келісімімен'],
  ['С наставником', 'Тәлімгермен бірге'],
]

export function Catalog({ lang, age, onAgeChange, onChoose }: CatalogProps) {
  const t = (ru: string, kk: string) => (lang ? kk : ru)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const results = findSpaces(query).filter((space) => !category || space.id === category)

  function resetFilters() {
    setQuery('')
    setCategory('')
  }

  return (
    <section className="catalog" id="catalog" aria-labelledby="catalog-heading">
      <div className="wrap">
        <div className="catalog-heading">
          <div>
            <p className="catalog-location">
              <MapPin size={17} aria-hidden="true" /> Темиртау
            </p>
            <h2 id="catalog-heading">{t('Каталог площадок', 'Алаңдар каталогы')}</h2>
          </div>
          <p className="catalog-note">
            {t(
              'Демо-каталог. Площадки и расписание приведены для примера.',
              'Демо каталог. Алаңдар мен кесте мысал ретінде берілген.',
            )}
          </p>
        </div>

        <div className="catalog-tools">
          <label className="field catalog-search">
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              aria-label={t('Поиск площадок', 'Алаңдарды іздеу')}
              placeholder={t('Поиск по идее или оборудованию', 'Идея немесе жабдық бойынша іздеу')}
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
          {spaces.map((space) => (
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
                    <img src={'/photos/' + space.id + '.webp'} alt="" loading="lazy" />
                    <span>{space.category[lang]}</span>
                  </div>
                  <div className="catalog-card-body">
                    <h3>{space.title[lang]}</h3>
                    <p className="catalog-equipment">{space.equipment[lang]}</p>
                    <p className={'catalog-access access-' + access}>
                      <ShieldCheck size={17} aria-hidden="true" /> {accessLabels[access][lang]}
                    </p>
                    <button
                      className="catalog-choose"
                      aria-label={t('Выбрать время · ', 'Уақыт таңдау · ') + space.title[lang]}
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
            <h3>{t('Площадки не найдены', 'Алаң табылмады')}</h3>
            <p>
              {t(
                'Попробуй другой запрос или открой весь каталог.',
                'Басқа сөзді іздеп көр немесе толық каталогты аш.',
              )}
            </p>
            <button className="btn white" type="button" onClick={resetFilters}>
              {t('Сбросить фильтры', 'Сүзгілерді тазарту')}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
