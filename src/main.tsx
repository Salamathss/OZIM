import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Globe2,
  MapPin,
  Menu,
  X,
  Search,
  Check,
  Clock3,
  CalendarDays,
  Ticket,
  Plus,
  Mic2,
  Clapperboard,
  UsersRound,
  Lightbulb,
  CalendarCheck,
  SlidersHorizontal,
} from 'lucide-react'
import '@fontsource-variable/onest'
import '@fontsource-variable/source-serif-4'
import './style.css'
import {
  spaces,
  days,
  times,
  rule,
  conditions,
  findVenues,
  getVenue,
  cityCatalog,
  type Space,
  type Venue,
  type Booking,
} from './model'
import { browserBookings, browserStorage, type BookingOperation } from './browser-bookings'
import { Catalog } from './catalog'
import { CityPicker } from './city-picker'
import { defaultCityId, getCity } from './cities'

type Panel = 'search' | 'book' | 'mine' | 'org' | 'city' | 'privacy' | 'pass' | null
type T = (ru: string, kk: string) => string
const photo = (id: string) => '/photos/' + id + '.webp'
const getSpace = (id: string) => getVenue(id)!
const icons = [Mic2, Clapperboard, UsersRound]
const heroPhotos = ['focus', 'friends', 'band']
const statusText = {
  pending: ['На рассмотрении', 'Қаралуда'],
  approved: ['Одобрено', 'Мақұлданды'],
  declined: ['Отклонено', 'Қабылданбады'],
  cancelled: ['Отменено', 'Бас тартылды'],
}
function Logo() {
  return (
    <a className="logo" href="#top" aria-label="OZIM">
      <svg viewBox="0 0 120 44" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M16 10a16 16 0 1 1-.01 32A16 16 0 0 1 16 10m0 8.4a7.6 7.6 0 1 0 .01 15.2A7.6 7.6 0 0 0 16 18.4"
        />
        <path d="M33 11h26v7L45.3 33.4H59V41H32v-7l14-15.5H33zM63 14h9v27h-9zM76 11h8.8v3.3C88 9.6 96.7 8 101 14.8c5.2-7.6 18.6-6.6 18.6 6.6V41h-9V23c0-6.5-8.3-6.2-8.3.1V41h-9V23c0-6.6-8.4-6.2-8.4.1V41H76z" />
        <path d="m66-1 3 .1.1 3.6 3-2 1.7 2.5-3.4 2.1 3.5 1.5-1.3 2.9-3.5-1.8.1 3.9H66l.1-3.9-3.4 2-1.6-2.8 3.4-1.8-3.4-1.9L62.7.8 66 2.7z" />
      </svg>
    </a>
  )
}
function Eyes() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    function move(e: PointerEvent) {
      const el = ref.current
      if (!el) return
      const box = el.getBoundingClientRect()
      const angle = Math.atan2(e.clientY - box.y - box.height / 2, e.clientX - box.x - box.width / 2)
      el.style.setProperty('--x', Math.cos(angle) * 30 + '%')
      el.style.setProperty('--y', Math.sin(angle) * 30 + '%')
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <span className="eyes" ref={ref} aria-hidden="true">
      <i />
      <i />
    </span>
  )
}
function App() {
  const [lang, setLang] = useState(localStorage.getItem('ozim-lang') === 'kk' ? 1 : 0)
  const [city, setCity] = useState(
    () => getCity(localStorage.getItem('ozim-city') ?? '') ?? getCity(defaultCityId)!,
  )
  const t: T = (a, b) => (lang ? b : a)
  const [menu, setMenu] = useState('')
  const [slide, setSlide] = useState(0)
  const [sticky, setSticky] = useState(false)
  const [panel, setPanel] = useState<Panel>(null)
  const [goal, setGoal] = useState('')
  const [space, setSpace] = useState(() => cityCatalog(defaultCityId)[0])
  const [age, setAge] = useState(16)
  const [day, setDay] = useState(days()[0])
  const [time, setTime] = useState('')
  const [accepted, setAccepted] = useState(false)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [pass, setPass] = useState<Booking>()
  const [err, setErr] = useState(0)
  const [busy, setBusy] = useState(false)
  const [quiz, setQuiz] = useState<number[]>([])
  const dialog = useRef<HTMLDialogElement>(null)
  const bookingOrigin = useRef<'catalog' | 'search'>('search')
  const header = useRef<HTMLElement>(null)
  const startX = useRef(0)
  const ruleId = rule(space, age)
  const date = (d: string) =>
    new Date(d + 'T12:00:00').toLocaleDateString(lang ? 'kk-KZ' : 'ru-RU', {
      day: 'numeric',
      month: 'short',
    })
  const langSwitch = (l: number) => {
    setLang(l)
    localStorage.setItem('ozim-lang', l ? 'kk' : 'ru')
    setMenu('')
  }
  useEffect(() => {
    document.documentElement.lang = lang ? 'kk' : 'ru'
    document.title =
      'OZIM — ' + t('Твои идеи. Возможности твоего города.', 'Сенің идеяң. Қалаңның мүмкіндіктері.')
  }, [lang])
  useEffect(() => {
    if (window.location.hash === '#catalog') {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])
  useEffect(() => {
    const scroll = () => setSticky(window.scrollY > 70)
    const close = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenu('')
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu('')
    }
    scroll()
    window.addEventListener('scroll', scroll)
    window.addEventListener('pointerdown', close)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('pointerdown', close)
      window.removeEventListener('keydown', esc)
    }
  }, [])
  async function sync(...operation: BookingOperation | []) {
    const request: BookingOperation = operation.length ? operation : ['GET']
    const [method, body] = request
    setBusy(true)
    setErr(0)
    try {
      if (browserStorage) {
        const result = await browserBookings(...request)
        if (!result.bookings) return setErr(result.error)
        setBookings(result.bookings)
      } else {
        const res = await fetch('/api/requests', {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
        if (!res.ok) return setErr(res.status)
        setBookings(await res.json())
      }
      if (method === 'POST') setPanel('mine')
    } catch {
      setErr(500)
    } finally {
      setBusy(false)
    }
  }
  useEffect(() => {
    const d = dialog.current!
    if (panel) {
      if (!d.open) d.showModal()
      d.scrollTop = 0
      document.body.style.overflow = 'hidden'
      if (['mine', 'org', 'book'].includes(panel)) void sync()
    } else {
      d.close()
      document.body.style.overflow = ''
    }
  }, [panel])
  const open = (p: Panel) => {
    setErr(0)
    setMenu('')
    setPanel(p)
  }
  const search = (text = '') => {
    setGoal(text)
    open('search')
  }
  const chooseCity = (id: string) => {
    const selected = getCity(id)
    if (!selected) return
    setCity(selected)
    localStorage.setItem('ozim-city', id)
    open(null)
    if (location.hash !== '#catalog') location.hash = 'catalog'
    requestAnimationFrame(() => document.getElementById('catalog')?.scrollIntoView())
  }
  const choose = (s: Space | Venue, description = '', origin: 'catalog' | 'search' = 'search') => {
    const venue = 'cityId' in s ? s : cityCatalog(city.id).find((item) => item.kind === s.id)
    if (!venue) {
      if (cityCatalog(city.id).length) search()
      else open('city')
      return
    }
    bookingOrigin.current = origin
    setSpace(venue)
    setGoal(description.trim() || venue.example[lang])
    setTime('')
    setAccepted(false)
    setDay(days()[0])
    open('book')
  }
  const toggle = (name: string) => setMenu(menu === name ? '' : name)
  const move = (n: number) => setSlide((prev) => (prev + n + heroPhotos.length) % heroPhotos.length)
  const start = t('Найти площадку', 'Алаң табу')
  const how = t('Как это работает', 'Қалай жұмыс істейді')
  const mine = t('Мои заявки', 'Өтінімдерім')
  const org = t('Организациям', 'Ұйымдарға')
  const about = t('О проекте', 'Жоба туралы')
  const catalog = t('Каталог', 'Каталог')
  const goalMatches = panel === 'search' ? findVenues(city.id, goal) : []
  const demo = t(
    'Демо · Площадки, адреса и расписание приведены для примера.',
    'Демо · Алаңдар, мекенжайлар мен кесте мысал ретінде берілген.',
  )
  const noResult = t(
    'Пока нет подходящей площадки. Попробуй другие слова или посмотри весь каталог.',
    'Әзірше сәйкес алаң жоқ. Басқа сөздерді жазып көр немесе бүкіл каталогты қара.',
  )
  const steps = [
    [
      t('Опиши идею', 'Идеяңды жаз'),
      t(
        'Что ты хочешь сделать? Напиши своими словами, например «Хочу записать свой первый трек».',
        'Не істегің келеді? Өз сөзіңмен жаз. Мысалы, «Алғашқы әнімді жазғым келеді».',
      ),
    ],
    [
      t('Выбери место', 'Орын таңда'),
      t(
        'Сравни площадки, посмотри, какое есть оборудование и можно ли прийти самостоятельно.',
        'Алаңдарды салыстыр, қандай жабдық барын және өз бетіңмен келе алатыныңды тексер.',
      ),
    ],
    [
      t('Отправь заявку', 'Өтінім жібер'),
      t(
        'Выбери день и время. Когда площадка подтвердит заявку, в разделе «Мои заявки» появится пропуск.',
        'Күн мен уақытты таңда. Алаң өтінімді мақұлдаған соң «Өтінімдерім» бөлімінде рұқсатнама пайда болады.',
      ),
    ],
  ]
  const nav = (
    <>
      <a href="#how" onClick={() => setMenu('')}>
        {how}
      </a>
      <a href="#about" onClick={() => setMenu('')}>
        {about}
      </a>
      <button onClick={() => open('org')}>{org}</button>
    </>
  )
  const langs = (
    <>
      {['Русский', 'Қазақша'].map((s, i) => (
        <button key={s} onClick={() => langSwitch(i)}>
          {s}
          {i === lang && <Check size={17} />}
        </button>
      ))}
    </>
  )
  const quizOptions = [
    [
      t('Что тебе ближе?', 'Саған не жақын?'),
      t('Творчество', 'Шығармашылық'),
      t('Команда и технологии', 'Команда мен технология'),
    ],
    quiz[0]
      ? [
          t('Чем займёшься?', 'Немен айналысасың?'),
          t('Соберу прототип', 'Прототип жасаймын'),
          t('Соберу команду', 'Команда жинаймын'),
        ]
      : [
          t('Что хочешь создать?', 'Не жасағың келеді?'),
          t('Музыку', 'Музыка'),
          t('Видео или выставку', 'Бейне немесе көрме'),
        ],
    [t('Сколько тебе лет?', 'Жасың нешеде?'), '15', '16', '17'],
  ]
  const recommended = spaces[quiz[0] ? (quiz[1] ? 2 : 3) : quiz[1] ? 1 : 0]
  return (
    <>
      <header ref={header} className={sticky || menu === 'mobile' ? 'docked' : ''}>
        <div className="bar">
          <Logo />
          <nav>
            <a href="#catalog" onClick={() => setMenu('')}>
              {catalog}
            </a>
            {nav}
          </nav>
          <div className="actions">
            <div className="popover language">
              <button onClick={() => toggle('lang')} aria-expanded={menu === 'lang'}>
                <Globe2 size={18} />
                {lang ? 'ҚАЗ' : 'РУС'}
                <ChevronDown size={14} />
              </button>
              {menu === 'lang' && <div className="drop">{langs}</div>}
            </div>
            <button className="btn white account" onClick={() => open('mine')}>
              {mine}
            </button>
            <button className="btn" onClick={() => search()}>
              {t('Начать', 'Бастау')}
            </button>
            <button className="burger" aria-label={t('Меню', 'Мәзір')} onClick={() => toggle('mobile')}>
              {menu === 'mobile' ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu === 'mobile' && (
          <div className="mobile-menu">
            <a href="#catalog" onClick={() => setMenu('')}>
              {catalog}
            </a>
            {nav}
            <button onClick={() => open('mine')}>{mine}</button>
            <div>{langs}</div>
          </div>
        )}
      </header>
      <main>
        <section
          className={'hero slide' + slide}
          id="top"
          onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const diff = e.changedTouches[0].clientX - startX.current
            if (Math.abs(diff) > 65) move(diff < 0 ? 1 : -1)
          }}
        >
          <div className="backdrop">
            {heroPhotos.map((id, i) => (
              <img
                className={i === slide ? 'active' : ''}
                key={id}
                src={photo(id)}
                fetchPriority={i === 0 ? 'high' : 'low'}
                alt=""
              />
            ))}
          </div>
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <button className="location" onClick={() => open('city')}>
                <MapPin size={20} fill="currentColor" />
                {city.name[lang]}
                <ChevronDown size={16} />
              </button>
              <h1>
                {t('Твои идеи.', 'Сенің идеяң.')}
                <br />
                {t('Возможности', 'Қалаңның')}
                <br />
                {t('твоего города', 'мүмкіндіктері')} <Eyes />
              </h1>
              <p>
                {t(
                  'Найди студию, оборудование или пространство для своего проекта. Для подростков 15–17 лет.',
                  'Жобаңа студия, жабдық немесе орын тап. 15–17 жастағы жасөспірімдерге арналған.',
                )}
              </p>
              <a className="btn big" href="#catalog">
                {start}
                <ArrowUpRight size={22} />
              </a>
            </div>
            <div className="slide-control">
              <div className="dots">
                {heroPhotos.map((id, i) => (
                  <button
                    key={id}
                    aria-label={t('Фото ', 'Фото ') + (i + 1)}
                    aria-current={i === slide}
                    onClick={() => setSlide(i)}
                  />
                ))}
              </div>
              <button aria-label={t('Предыдущее фото', 'Алдыңғы фото')} onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <button aria-label={t('Следующее фото', 'Келесі фото')} onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
            <a className="down" href="#catalog" aria-label={t('Перейти к каталогу', 'Каталогқа өту')}>
              <ArrowDown size={22} />
            </a>
          </div>
        </section>
        <Catalog
          key={city.id}
          lang={lang}
          age={age}
          city={city}
          onCityChange={() => open('city')}
          onAgeChange={(value) => {
            setAge(value)
            setAccepted(false)
          }}
          onChoose={(venue) => choose(venue, '', 'catalog')}
        />
        <section className="wrap intro" id="about">
          <div>
            <h2>
              {t(
                'Ты решаешь, что создать. OZIM помогает найти для этого ',
                'Нені жасайтыныңды өзің шеш. OZIM оған ',
              )}
              <em>{t('место в городе.', 'қалаңнан орын табуға көмектеседі.')}</em>
            </h2>
            <p>
              {t(
                'Выбери город в Казахстане, найди площадку для своей идеи и посмотри условия доступа.',
                'Қазақстаннан қала таңда, идеяңа сай алаң тауып, кіру шарттарын қара.',
              )}
            </p>
            <button className="btn" onClick={() => search()}>
              {t('Рассказать об идее', 'Идеямды жазу')}
              <ArrowUpRight />
            </button>
          </div>
          <div className="phones" aria-hidden="true">
            {[0, 1].map((i) => (
              <div key={i} className="phone">
                <div className="notch" />
                <b>ozim</b>
                <img loading="lazy" src={photo(i ? 'crew' : 'music')} alt="" />
                <h3>{spaces[i].title[lang]}</h3>
                <small>
                  {t('Пример площадки', 'Алаң мысалы')} · 60 {t('мин', 'мин')}
                </small>
                <div className="mock">
                  <CalendarDays />
                  {date(days()[i])}
                  <Clock3 />
                  16:00
                </div>
                <span className="btn">{t('Выбрать время', 'Уақыт таңдау')}</span>
              </div>
            ))}
          </div>
        </section>
        <div className="strip" aria-hidden="true">
          {[0, 1].map((i) => (
            <div key={i}>
              {spaces.map((s) => (
                <span key={s.id}>
                  {s.example[lang]} <b>✳</b>
                </span>
              ))}
            </div>
          ))}
        </div>
        <section className="wrap steps center" id="how">
          <h2>
            {how} <Eyes />
          </h2>
          <div className="cards">
            {steps.map(([title, body], i) => {
              const Icon = [Lightbulb, SlidersHorizontal, CalendarCheck][i]
              return (
                <article key={i}>
                  <span className="sticker">
                    <Icon />
                  </span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  {i === 1 ? (
                    <div className="prints">
                      {['music', 'crew', 'sport'].map((id) => (
                        <img key={id} loading="lazy" src={photo(id)} alt="" />
                      ))}
                    </div>
                  ) : i === 0 ? (
                    <div className="bubbles">
                      {icons.map((Icon, j) => (
                        <span key={j}>
                          <Icon />
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="pass-sample">
                      <Ticket /> OZIM Pass <Check />
                    </div>
                  )}
                </article>
              )
            })}
          </div>
          <button className="btn" onClick={() => search()}>
            {t('Попробовать', 'Байқап көру')}
            <ArrowUpRight />
          </button>
        </section>
        <section className="wrap quiz center" id="quiz">
          <span>{t('Подбор площадки', 'Алаң таңдау')}</span>
          {quiz.length < 3 ? (
            <>
              <h2>{quizOptions[quiz.length][0]}</h2>
              {quizOptions[quiz.length].slice(1).map((opt, i) => (
                <button
                  className="answer"
                  key={opt}
                  onClick={() => {
                    if (quiz.length === 2) setAge(i + 15)
                    setQuiz([...quiz, i])
                  }}
                >
                  {opt}
                </button>
              ))}
            </>
          ) : (
            <>
              <h2>{recommended.title[lang]}</h2>
              <button className="answer" onClick={() => choose(recommended)}>
                {t('Посмотреть условия', 'Шарттарды көру')} <ArrowRight size={18} />
              </button>
              {recommended.id === 'camera' && (
                <button className="answer" onClick={() => choose(spaces[5])}>
                  {spaces[5].title[lang]}
                </button>
              )}
            </>
          )}
          <div className="progress">
            {[0, 1, 2].map((i) => (
              <button
                aria-label={t('Шаг ', 'Қадам ') + (i + 1)}
                key={i}
                disabled={i > quiz.length}
                className={i <= quiz.length ? 'on' : ''}
                onClick={() => setQuiz(quiz.slice(0, i))}
              />
            ))}
          </div>
          {quiz.length > 0 && (
            <button className="reset" onClick={() => setQuiz([])}>
              {t('Начать заново', 'Қайта бастау')}
            </button>
          )}
        </section>
        <div className="light">
          <section className="wrap features">
            {spaces.slice(0, 3).map((s, i) => {
              const Icon = icons[i]
              return (
                <article key={s.id}>
                  <div>
                    <h2>{s.example[lang]}</h2>
                    <p>{s.desc[lang]}</p>
                    <button className="btn" onClick={() => choose(s)}>
                      {t('Выбрать время', 'Уақыт таңдау')} <ArrowUpRight />
                    </button>
                  </div>
                  <figure>
                    <img loading="lazy" src={photo(['band', 'crew', 'group'][i])} alt={s.title[lang]} />
                    <span>
                      <Icon />
                    </span>
                  </figure>
                </article>
              )
            })}
          </section>
        </div>
        <section className="wrap projects center">
          <h2>
            {t('С чего можно начать', 'Неден бастауға болады')} <Eyes />
          </h2>
          <img src={photo('friends')} alt="" loading="lazy" />
          <div>
            {[0, 1, 4].map((n, i) => (
              <button key={n} onClick={() => choose(spaces[n])}>
                <span>
                  0{i + 1} <ArrowUpRight />
                </span>
                <h3>{spaces[n].example[lang]}</h3>
                <p>
                  {
                    [
                      t(
                        'Принеси текст и минус, запиши несколько дублей и выбери лучший.',
                        'Мәтін мен фонограмманы әкел, бірнеше рет жазып, үздігін таңда.',
                      ),
                      t(
                        'Придумай сцену, собери друзей и сними первую минуту короткометражки.',
                        'Бір көрініс ойлап тап, достарыңды жинап, қысқаметражды фильмнің алғашқы минутын түсір.',
                      ),
                      t(
                        'Позови друзей на площадку и устрой турнир по баскетболу три на три.',
                        'Достарыңды алаңға шақырып, үшке үш баскетбол турнирін өткіз.',
                      ),
                    ][i]
                  }
                </p>
              </button>
            ))}
          </div>
        </section>
        <section className="stats wrap center">
          {[
            ['6', t('типов площадок', 'алаң түрі')],
            ['15–17', t('лет участникам', 'жас аралығы')],
            ['60', t('минут на занятие', 'минуттық сабақ')],
          ].map(([n, l]) => (
            <div key={n}>
              <h2>{n}</h2>
              {l}
            </div>
          ))}
        </section>
        <Faq t={t} />
      </main>
      <footer>
        <div className="last center">
          <h2>{t('Начнём с твоей идеи?', 'Идеяңнан бастайық па?')}</h2>
          <button className="btn big" onClick={() => search()}>
            {start}
            <ArrowUpRight />
          </button>
        </div>
        <div className="wrap foot">
          <div>
            <Logo />
            <p>{t('Твоя жизнь. Твой выбор.', 'Өз өмірің. Өз таңдауың.')}</p>
          </div>
          <div>
            <b>{catalog}</b>
            {spaces.map((s) => (
              <button key={s.id} onClick={() => choose(s)}>
                {s.title[lang]}
              </button>
            ))}
          </div>
          <div>
            <b>OZIM</b>
            {nav}
            <a href="#faq">{t('Вопросы и ответы', 'Сұрақтар мен жауаптар')}</a>
          </div>
          <div>
            <b>{t('Мой OZIM', 'Менің OZIM')}</b>
            <button onClick={() => open('mine')}>{mine}</button>
            <a href="#quiz">{t('Подбор площадки', 'Алаң таңдау')}</a>
            {langs}
          </div>
        </div>
        <div className="wrap bottom">
          <span>© 2026 OZIM</span>
          <button onClick={() => open('privacy')}>{t('Конфиденциальность', 'Құпиялылық')}</button>
        </div>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="panelTitle"
        onCancel={() => open(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) open(null)
        }}
      >
        <div className="panel">
          <div className="panel-top">
            {panel === 'book' || panel === 'pass' ? (
              <button
                onClick={() => {
                  if (panel === 'pass') open('mine')
                  else if (bookingOrigin.current === 'catalog') open(null)
                  else search()
                }}
              >
                <ArrowLeft size={18} />
                {panel === 'pass'
                  ? mine
                  : bookingOrigin.current === 'catalog'
                    ? catalog
                    : t('Поиск площадок', 'Алаңдарды іздеу')}
              </button>
            ) : (
              <strong>ozim</strong>
            )}
            <button className="close" aria-label={t('Закрыть', 'Жабу')} onClick={() => open(null)}>
              <X />
            </button>
          </div>
          {panel === 'search' && (
            <>
              <h2 id="panelTitle">{t('Что хочешь сделать?', 'Не істегің келеді?')}</h2>
              <button className="catalog-location" onClick={() => open('city')}>
                <MapPin size={17} aria-hidden="true" /> {city.name[lang]}{' '}
                <ChevronDown size={15} aria-hidden="true" />
              </button>
              <label className="field">
                <Search />
                <input
                  type="search"
                  maxLength={140}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder={t('Хочу записать песню', 'Ән жазғым келеді')}
                />
              </label>
              <small>{demo}</small>
              <div className="results">
                {goalMatches.map((s) => (
                  <button key={s.id} onClick={() => choose(s, goal)}>
                    <img src={photo(s.photo)} alt="" />
                    <span>
                      {s.title[lang]}
                      <small>
                        {s.name} · {s.address[lang]}
                      </small>
                    </span>
                    <ArrowUpRight />
                  </button>
                ))}
              </div>
              {!goalMatches.length && (
                <>
                  <p>{noResult}</p>
                  <button
                    className="btn"
                    onClick={() => (cityCatalog(city.id).length ? setGoal('') : open('city'))}
                  >
                    {cityCatalog(city.id).length
                      ? t('Все площадки', 'Барлық алаңдар')
                      : t('Сменить город', 'Қаланы ауыстыру')}
                  </button>
                </>
              )}
            </>
          )}
          {panel === 'book' && (
            <>
              <img src={photo(space.photo)} alt="" className="venue" />
              <h2 id="panelTitle">{space.title[lang]}</h2>
              <small>
                <b>{space.name}</b> · {getCity(space.cityId)?.name[lang]}
              </small>
              <small>
                {t('Демо-адрес', 'Демо мекенжай')} · {space.address[lang]}
              </small>
              <p>{space.desc[lang]}</p>
              <small>{demo}</small>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  void sync('POST', { space: space.id, goal, age, day, time, accepted })
                }}
              >
                <label>
                  {t('Твоя идея', 'Сенің идеяң')}
                  <input
                    required
                    maxLength={140}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                  />
                </label>
                <b>{t('Сколько тебе лет?', 'Жасың нешеде?')}</b>
                <div className="choices">
                  {[15, 16, 17].map((a) => (
                    <button
                      key={a}
                      type="button"
                      aria-pressed={age === a}
                      onClick={() => {
                        setAge(a)
                        setAccepted(false)
                      }}
                    >
                      {a}
                    </button>
                  ))}
                </div>
                <div className="notice" aria-live="polite">
                  {conditions[ruleId][lang]}
                  {ruleId > 0 && (
                    <label className="agree">
                      <input
                        type="checkbox"
                        required
                        checked={accepted}
                        onChange={(e) => setAccepted(e.target.checked)}
                      />
                      {t('Условие понятно', 'Шарт түсінікті')}
                    </label>
                  )}
                </div>
                <b>{t('Дата', 'Күні')}</b>
                <div className="choices">
                  {days().map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={day === d}
                      onClick={() => {
                        setDay(d)
                        setTime('')
                      }}
                    >
                      {date(d)}
                    </button>
                  ))}
                </div>
                <b>{t('Начало занятия · 60 минут', 'Сабақтың басталуы · 60 минут')}</b>
                <div className="choices">
                  {times.map((v) => (
                    <button
                      key={v}
                      type="button"
                      disabled={bookings.some(
                        (r) =>
                          r.space === space.id &&
                          r.day === day &&
                          r.time === v &&
                          ['pending', 'approved'].includes(r.status),
                      )}
                      aria-pressed={time === v}
                      onClick={() => setTime(v)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                <small>
                  {t(
                    'Не указывай личные данные. Заявка останется в демо и не отправится реальной организации.',
                    'Жеке деректеріңді жазба. Өтінім демода қалады, ұйымға жіберілмейді.',
                  )}
                </small>
                <button
                  className="btn"
                  disabled={busy || !time || !goal.trim() || (ruleId > 0 && !accepted)}
                >
                  {t('Создать заявку', 'Өтінім беру')}
                  <ArrowRight />
                </button>
              </form>
            </>
          )}
          {(panel === 'mine' || panel === 'org') && (
            <>
              <h2 id="panelTitle">{panel === 'mine' ? mine : t('Панель организации', 'Ұйым панелі')}</h2>
              <p>
                {panel === 'mine'
                  ? t(
                      'Здесь можно следить за статусом заявки. В демо ты можешь открыть панель организации и проверить обе стороны.',
                      'Өтінімнің күйін осында бақылай аласың. Демода ұйым панелін ашып, екі тарапты да көре аласың.',
                    )
                  : t(
                      'Демо для организаций. Здесь видны только заявки из этого браузера. Выбери решение, чтобы обновить статус.',
                      'Ұйымдарға арналған демо. Мұнда тек осы браузердегі өтінімдер бар. Күйді өзгерту үшін шешім қабылда.',
                    )}
              </p>
              <button className="switch" onClick={() => open(panel === 'mine' ? 'org' : 'mine')}>
                {panel === 'mine' ? t('Панель организации', 'Ұйым панелі') : mine}
                <ArrowUpRight size={18} />
              </button>
              {!bookings.length && !busy && (
                <div className="empty">
                  <Ticket size={40} />
                  <p>{t('Заявок пока нет', 'Әзірше өтінім жоқ')}</p>
                  <button className="btn" onClick={() => search()}>
                    {start}
                  </button>
                </div>
              )}
              {bookings.map((r) => (
                <article key={r.id} className="request">
                  <small className={r.status}>{statusText[r.status][lang]}</small>
                  <h3>{getSpace(r.space).title[lang]}</h3>
                  <small>
                    {getSpace(r.space).name} · {getCity(getSpace(r.space).cityId)?.name[lang]}
                  </small>
                  <p>{r.goal}</p>
                  <b>
                    {date(r.day)} · {r.time} · {r.age} {t('лет', 'жас')}
                  </b>
                  <small>{conditions[rule(getSpace(r.space), r.age)][lang]}</small>
                  <div className="choices">
                    {panel === 'org' &&
                      r.status === 'pending' &&
                      (['approved', 'declined'] as const).map((status) => (
                        <button
                          key={status}
                          disabled={busy}
                          onClick={() => sync('PATCH', { id: r.id, status })}
                        >
                          {status === 'approved'
                            ? t('Одобрить', 'Мақұлдау')
                            : t('Отклонить', 'Қабылдамау')}
                        </button>
                      ))}
                    {panel === 'mine' && r.status === 'approved' && (
                      <button
                        onClick={() => {
                          setPass(r)
                          open('pass')
                        }}
                      >
                        OZIM Pass
                      </button>
                    )}
                    {panel === 'mine' && ['pending', 'approved'].includes(r.status) && (
                      <button
                        disabled={busy}
                        onClick={() => {
                          if (confirm(t('Отменить заявку?', 'Өтінімнен бас тартасың ба?')))
                            void sync('PATCH', { id: r.id, status: 'cancelled' })
                        }}
                      >
                        {t('Отменить', 'Бас тарту')}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </>
          )}
          {panel === 'pass' && pass && (
            <article className="ticket">
              <Ticket size={42} />
              <h2 id="panelTitle">OZIM Pass</h2>
              <h3>{getSpace(pass.space).title[lang]}</h3>
              <small>
                {getSpace(pass.space).name} · {getCity(getSpace(pass.space).cityId)?.name[lang]}
              </small>
              <p>
                {date(pass.day)} · {pass.time} · 60 мин
              </p>
              <p>{conditions[rule(getSpace(pass.space), pass.age)][lang]}</p>
              <b>OZIM-{pass.id.slice(0, 8).toUpperCase()}</b>
              <small>{t('Демо · Недействителен для входа', 'Демо · Кіруге жарамсыз')}</small>
            </article>
          )}
          {panel === 'city' && <CityPicker lang={lang} cityId={city.id} onSelect={chooseCity} />}
          {panel === 'privacy' && (
            <>
              <h2 id="panelTitle">{t('Конфиденциальность', 'Құпиялылық')}</h2>
              <p>
                {browserStorage
                  ? t(
                      'Демо хранит текст заявки, возраст, дату, время, площадку, статус и выбранный язык в этом браузере. Очистка данных сайта удаляет заявки.',
                      'Демо өтінім мәтінін, жасты, күнді, уақытты, алаңды, күйді және таңдалған тілді осы браузерде сақтайды. Сайт деректерін тазаласаң, өтінімдер жойылады.',
                    )
                  : t(
                      'Демо хранит текст заявки, возраст, дату, время, выбранную площадку и статус в локальной базе. Случайный идентификатор в cookie связывает их с браузером на 30 дней. Выбор языка сохраняется в браузере.',
                      'Демо өтінімді, жасты, күнді, уақытты, алаң мен күйді жергілікті базада сақтайды. Кездейсоқ cookie коды оларды браузермен 30 күнге байланыстырады. Тіл таңдауы браузерде сақталады.',
                    )}
              </p>
              <p>
                {t(
                  'Не указывай имя, телефон или домашний адрес. OZIM не запрашивает геолокацию.',
                  'Атыңды, телефоныңды немесе мекенжайыңды жазба. OZIM геолокацияны сұрамайды.',
                )}
              </p>
            </>
          )}
          {!!err && (
            <p role="alert">
              {err === 409
                ? t(
                    'Статус или время изменились. Обнови данные.',
                    'Күй немесе уақыт өзгерді. Деректерді жаңарт.',
                  )
                : t(
                    'Не удалось сохранить или загрузить данные. Проверь соединение.',
                    'Деректерді сақтау немесе жүктеу мүмкін болмады. Байланысты тексер.',
                  )}{' '}
              <button
                onClick={() => {
                  setTime('')
                  void sync()
                }}
              >
                {t('Обновить', 'Жаңарту')}
              </button>
            </p>
          )}
        </div>
      </dialog>
    </>
  )
}

function Faq({ t }: { t: T }) {
  const questions = [
    [
      t('Кому подходит OZIM?', 'OZIM кімге арналған?'),
      t(
        'Подросткам 15–17 лет в Казахстане, которые хотят начать свой проект самостоятельно или вместе с друзьями.',
        'Қазақстанда өз жобасын жалғыз немесе достарымен бірге бастағысы келетін 15–17 жастағы жасөспірімдерге.',
      ),
    ],
    [
      t('Можно уже прийти на площадку?', 'Алаңға қазір баруға бола ма?'),
      t(
        'Пока это демонстрация. Места, фотографии, расписание и условия показывают, как будет работать сервис. Демо-пропуск не даёт права входа.',
        'Әзірге бұл демонстрация. Орындар, фотолар, кесте мен шарттар сервистің жұмысын көрсетеді. Демо рұқсатнамамен кіруге болмайды.',
      ),
    ],
    [
      t('Нужно ли разрешение родителей?', 'Ата-ананың рұқсаты керек пе?'),
      t(
        'Это зависит от возраста и правил конкретной площадки. В карточке выбери возраст, чтобы увидеть пример условий.',
        'Бұл жасыңа және алаңның ережелеріне байланысты. Шарттардың мысалын көру үшін жасыңды таңда.',
      ),
    ],
    [
      t('Как узнать, что заявку приняли?', 'Өтінімнің мақұлданғанын қалай білемін?'),
      t(
        'Открой «Мои заявки». После одобрения там появится OZIM Pass с датой, временем и номером заявки.',
        '«Өтінімдерім» бөлімін аш. Мақұлдаған соң күні, уақыты және нөмірі жазылған OZIM Pass пайда болады.',
      ),
    ],
    [
      t('Сколько это стоит?', 'Бағасы қанша?'),
      t(
        'Демо бесплатно. Стоимость посещения реальных площадок пока неизвестна.',
        'Демо тегін. Нақты алаңдарға бару құны әзірге белгісіз.',
      ),
    ],
    [
      t('Можно отменить заявку?', 'Өтінімнен бас тартуға бола ма?'),
      t(
        'Да. Зайди в «Мои заявки», нажми «Отменить» и подтверди решение. Время снова станет доступным.',
        'Иә. «Өтінімдерім» бөлімінен «Бас тарту» батырмасын басып, раста. Уақыт қайта босайды.',
      ),
    ],
    [
      t('Что делать, если моей идеи нет в списке?', 'Идеям тізімде болмаса не істеймін?'),
      t(
        'Напиши её своими словами в поиске. Если совпадений нет, посмотри весь каталог. Для некоторых идей подходящих площадок пока нет.',
        'Іздеуге өз сөзіңмен жаз. Нәтиже болмаса, толық каталогты қара. Кейбір идеяларға әзірше лайықты алаң жоқ.',
      ),
    ],
  ]
  return (
    <section className="wrap faq" id="faq">
      <h2>{t('Частые вопросы', 'Жиі қойылатын сұрақтар')}</h2>
      {questions.map(([q, a]) => (
        <details key={q} name="faq">
          <summary>
            {q}
            <Plus size={20} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  )
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
