import { defaultCityId } from './cities.ts'
import { cityVenues } from './venue-data.ts'

export const spaces = [
  {
    id: 'music',
    age: 16,
    title: ['Музыкальная студия', 'Музыка студиясы'],
    category: ['Музыка', 'Музыка'],
    equipment: ['Микрофон, наушники, синтезатор', 'Микрофон, құлаққап, синтезатор'],
    example: ['Записать трек', 'Ән жазу'],
    desc: [
      'Запиши вокал, сведи первый трек или попробуй себя в подкасте. В студии есть микрофон, наушники, клавиши и компьютер для записи.',
      'Вокал жаз, алғашқы трегіңді өңде немесе подкаст түсір. Студияда микрофон, құлаққап, синтезатор мен компьютер бар.',
    ],
    keys: /песн|петь|трек|запис|музы|микроф|подкаст|вокал|гитар|репетиц|альбом|рэп|бит\b|ән|жазу|әуен|караоке|music|song|record/i,
  },
  {
    id: 'camera',
    age: 17,
    title: ['Киностудия', 'Киностудия'],
    category: ['Фото и видео', 'Фото және бейне'],
    equipment: ['Камера, штатив, свет для съёмки', 'Камера, штатив, түсірілім жарығы'],
    example: ['Снять фильм', 'Фильм түсіру'],
    desc: [
      'Сними клип с друзьями или короткий фильм о городе. Возьми камеру, штатив и свет, а потом собери лучшие дубли на монтажном компьютере.',
      'Достарыңмен клип немесе қала туралы қысқаметражды фильм түсір. Камера, штатив пен жарықты қолданып, үздік кадрларды компьютерде өңде.',
    ],
    keys: /фильм|камера|камеру|кино|видео|снять|клип|блог|съ[её]м|фото|монтаж|ролик|түсір|бейне|film|video|movie/i,
  },
  {
    id: 'team',
    age: 15,
    title: ['Коворкинг', 'Коворкинг'],
    category: ['Коворкинг', 'Коворкинг'],
    equipment: ['Wi-Fi, доска, экран', 'Wi-Fi, жазу тақтасы, экран'],
    example: ['Собрать команду', 'Команда жинау'],
    desc: [
      'Собери команду за одним столом, обсуди идею стартапа или подготовь презентацию. Есть Wi-Fi, доска для заметок и большой экран.',
      'Командаңмен бірге стартап идеясын талқыла немесе презентация дайында. Wi-Fi, жазу тақтасы мен үлкен экран бар.',
    ],
    keys: /проект(?!ор)|стартап|команд|коворкинг|встреч|презентац|сайт|уч[её]б|урок|приложен|хакатон|жоба|кездесу|топ|оқу|startup|team/i,
  },
  {
    id: 'lab',
    age: 18,
    title: ['Мастерская 3D', '3D шеберханасы'],
    category: ['Технологии', 'Технология'],
    equipment: ['3D-принтер, набор электроники', '3D принтер, электроника жинағы'],
    example: ['Собрать робота', 'Робот құрастыру'],
    desc: [
      'Преврати эскиз в прототип на 3D-принтере или собери своего робота из набора электроники. С оборудованием поможет наставник.',
      '3D принтерде үлгі басып шығар немесе электроника жинағынан робот құрастыр. Тәлімгер жабдықты қолдануға көмектеседі.',
    ],
    keys: /робот|принтер|3[dд]|электрон|прототип|деталь|лаборатор|мастерск|шеберхана|модель|басып|конструктор/i,
  },
  {
    id: 'sport',
    age: 15,
    title: ['Спортплощадка', 'Спорт алаңы'],
    category: ['Спорт', 'Спорт'],
    equipment: ['Баскетбольные кольца, разметка', 'Баскетбол шығыршықтары, ойын сызықтары'],
    example: ['Провести тренировку', 'Жаттығу өткізу'],
    desc: [
      'Проведи тренировку для друзей или устрой небольшой турнир. На открытой площадке есть баскетбольные кольца и разметка для игры.',
      'Достарыңа жаттығу өткіз немесе шағын турнир ұйымдастыр. Ашық алаңда баскетбол шығыршықтары мен ойын сызықтары бар.',
    ],
    keys: /спорт|баскет|тренир|игр|турнир|мяч|матч|жаттығ|ойын|жарыс|алаң|basket/i,
  },
  {
    id: 'art',
    age: 16,
    title: ['Выставочный зал', 'Көрме залы'],
    category: ['Выставки', 'Көрмелер'],
    equipment: ['Стенды, подвесы, проектор', 'Стендтер, ілгіштер, проектор'],
    example: ['Открыть выставку', 'Көрме ашу'],
    desc: [
      'Покажи друзьям серию фотографий или устрой выставку работ одноклассников. В зале есть стенды, подвесы и проектор.',
      'Достарыңа фотосуреттеріңді көрсет немесе сыныптастарыңның жұмыстарынан көрме ұйымдастыр. Залда стендтер, ілгіштер мен проектор бар.',
    ],
    keys: /выстав|мероприят|галере|рисун|картин|творчеств|арт |көрме|сурет|іс-шара|exhibition/i,
  },
  {
    id: 'podcast',
    age: 16,
    title: ['Подкаст-студия', 'Подкаст студиясы'],
    category: ['Подкасты', 'Подкасттар'],
    equipment: ['Два микрофона, микшер, наушники', 'Екі микрофон, микшер, құлаққап'],
    example: ['Записать подкаст', 'Подкаст жазу'],
    desc: [
      'Запиши интервью или разговор с друзьями. Здесь есть два микрофона и микшер, чтобы записать голоса на отдельных дорожках.',
      'Сұхбат немесе достарыңмен әңгіме жаз. Екі микрофон мен микшер дауыстарды бөлек жолдарға жазуға мүмкіндік береді.',
    ],
    keys: /подкаст|интервью|микшер|сұхбат|podcast/i,
  },
  {
    id: 'events',
    age: 15,
    title: ['Зал для мероприятий', 'Іс-шаралар залы'],
    category: ['Мероприятия', 'Іс-шаралар'],
    equipment: ['Проектор, колонки, стулья', 'Проектор, динамиктер, орындықтар'],
    example: ['Организовать встречу', 'Кездесу ұйымдастыру'],
    desc: [
      'Устрой встречу клуба, показ короткометражек или открытый микрофон. В зале можно расставить стулья по кругу или рядами.',
      'Клуб кездесуін, қысқаметражды фильм көрсетілімін немесе ашық микрофон өткіз. Орындықтарды шеңберге не қатарға қоюға болады.',
    ],
    keys: /мероприят|событи|лекци|открытый микрофон|показ|іс-шара|көрсетілім|event/i,
  },
]
export type Space = (typeof spaces)[number]
export type Venue = Space & {
  kind: string
  cityId: string
  name: string
  address: string[]
  photo: string
}

const defaultPhotos: Record<string, string> = { podcast: 'sound', events: 'gallery' }
const legacyIds = ['music', 'camera', 'team', 'lab', 'sport', 'art']

const venues = Object.entries(cityVenues).flatMap(([cityId, group]) =>
  group.venues.map(([kind, name, street = 0, photo], index): Venue => {
    const template = spaces.find((space) => space.id === kind)
    if (!template) throw new Error('Unknown venue category: ' + kind)
    const [ru, kk] = group.streets[street]
    const unit = index + 1
    return {
      ...template,
      kind,
      cityId,
      id: cityId === defaultCityId && legacyIds.includes(kind) ? kind : cityId + '-' + (index + 1),
      name,
      address: [ru + ', павильон ' + unit, kk + ', ' + unit + '-павильон'],
      photo: photo ?? defaultPhotos[kind] ?? kind,
    }
  }),
)

const venuesById = new Map(venues.map((venue) => [venue.id, venue]))
export const getVenue = (id: string) => venuesById.get(id)
export const cityCatalog = (cityId: string) => venues.filter((venue) => venue.cityId === cityId)

const normalizeSearch = (text: string) => text.toLowerCase().replaceAll('ё', 'е').trim()

export function findVenues(cityId: string, query: string) {
  const options = cityCatalog(cityId)
  const normalized = normalizeSearch(query)
  if (!normalized) return options

  return options.filter(
    (space) =>
      space.keys.test(normalized) ||
      [space.title, space.category, space.example, space.equipment, space.address, [space.name]].some(
        (labels) => labels.some((label) => normalizeSearch(label).includes(normalized)),
      ),
  )
}

export type Booking = {
  id: string
  space: string
  goal: string
  age: number
  day: string
  time: string
  status: 'pending' | 'approved' | 'declined' | 'cancelled'
}
export const times = ['14:00', '15:00', '16:00', '17:00', '18:00']
export function days() {
  const now = Date.now() + 5 * 3600000
  return Array.from({ length: 7 }, (_, i) =>
    new Date(now + (i + 1) * 86400000).toISOString().slice(0, 10),
  )
}
export function rule(space: Space, age: number) {
  if (('kind' in space ? space.kind : space.id) === 'lab') return 2
  return age < space.age ? 1 : 0
}
export const conditions = [
  ['Можно прийти самостоятельно после одобрения заявки.', 'Өтінім мақұлданған соң өзің келе аласың.'],
  ['До посещения понадобится согласие родителя.', 'Келу үшін ата-анаңның келісімі қажет.'],
  [
    'Работать с оборудованием можно только с наставником.',
    'Жабдықпен тек тәлімгермен бірге жұмыс істеуге болады.',
  ],
]
