type Labels = [ru: string, kk: string]
type SeedVenue = [kind: string, name: string, street?: number, photo?: string]
type CityVenues = { streets: Labels[]; venues: SeedVenue[] }

// Fictional venue names and addresses for the demo catalogue.
export const cityVenues: Record<string, CityVenues> = {
  '352410000': {
    streets: [
      ['пр. Республики', 'Республика даңғылы'],
      ['пр. Металлургов', 'Металлургтер даңғылы'],
      ['7-й микрорайон', '7-шағынаудан'],
    ],
    venues: [
      ['music', 'Tolqyn'],
      ['camera', 'Кадр', 1],
      ['team', 'Birge', 2],
      ['lab', 'Qural', 1],
      ['sport', 'Три на три', 2],
      ['art', 'Qabyrğa'],
      ['podcast', 'Dauys', 1],
      ['events', 'Orta', 2],
    ],
  },
  '750000000': {
    streets: [
      ['ул. Панфилова', 'Панфилов көшесі'],
      ['ул. Тимирязева', 'Тимирязев көшесі'],
      ['пр. Абая', 'Абай даңғылы'],
      ['мкр. Самал', 'Самал шағынауданы'],
    ],
    venues: [
      ['music', 'Tape Room', 1, 'sound'],
      ['camera', 'Alma Frame', 2, 'lens'],
      ['team', 'Orta Lab'],
      ['lab', 'Qura Space', 1],
      ['sport', 'Samal Court', 3],
      ['art', 'Ақ зал', 2, 'gallery'],
      ['podcast', 'Голос города'],
      ['events', 'Qadam Hall', 3],
      ['team', 'Жоба', 1, 'city'],
    ],
  },
  '710000000': {
    streets: [
      ['пр. Туран', 'Тұран даңғылы'],
      ['ул. Кунаева', 'Қонаев көшесі'],
      ['пр. Кабанбай батыра', 'Қабанбай батыр даңғылы'],
      ['пр. Республики', 'Республика даңғылы'],
    ],
    venues: [
      ['team', 'Esil Hub', 1],
      ['lab', 'Qanat Lab', 2],
      ['camera', 'North Frame', 1, 'crew'],
      ['music', 'Saz Room', 3],
      ['sport', 'Turan Court'],
      ['art', 'AQ Gallery', 1, 'gallery'],
      ['podcast', 'Esil On Air', 3],
      ['events', 'Aspan Hall', 2],
    ],
  },
  '790000000': {
    streets: [
      ['пр. Байдибек би', 'Бәйдібек би даңғылы'],
      ['ул. Кунаева', 'Қонаев көшесі'],
      ['мкр. Нурсат', 'Нұрсәт шағынауданы'],
    ],
    venues: [
      ['music', 'Ontustik Sound', 1],
      ['camera', 'Күн Frame', 2, 'lens'],
      ['team', 'Nursat Hub', 2],
      ['art', 'Oñ Gallery', 1, 'gallery'],
      ['sport', 'Baidibek Court'],
      ['events', 'Sahna Hall'],
    ],
  },
  '351010000': {
    streets: [
      ['пр. Бухар Жырау', 'Бұқар жырау даңғылы'],
      ['мкр. Юго-Восток', 'Оңтүстік-Шығыс шағынауданы'],
      ['ул. Ермекова', 'Ермеков көшесі'],
    ],
    venues: [
      ['team', 'Ore Hub'],
      ['music', 'Ритм 09', 2, 'sound'],
      ['lab', 'Saryarqa Lab', 2],
      ['camera', 'Frame 09', 1],
      ['sport', 'Steppe Court', 1],
      ['podcast', 'Qara On Air'],
    ],
  },
  '101010000': {
    streets: [
      ['ул. Абая', 'Абай көшесі'],
      ['ул. Кабанбай батыра', 'Қабанбай батыр көшесі'],
    ],
    venues: [
      ['team', 'Irtysh Hub'],
      ['art', 'Qalam Gallery', 1],
      ['music', 'Semey Sound', 1, 'sound'],
    ],
  },
  '111010000': {
    streets: [
      ['ул. Абая', 'Абай көшесі'],
      ['ул. Ауэзова', 'Әуезов көшесі'],
    ],
    venues: [
      ['team', 'Kokshe Hub'],
      ['lab', 'Kokshe Maker', 1],
      ['events', 'Көк зал', 1],
    ],
  },
  '151010000': {
    streets: [
      ['пр. Абилкайыр хана', 'Әбілқайыр хан даңғылы'],
      ['мкр. Батыс-2', 'Батыс-2 шағынауданы'],
    ],
    venues: [
      ['music', 'Batys Sound'],
      ['team', 'Aqtobe Hub', 1],
      ['camera', 'West Frame', 1, 'lens'],
    ],
  },
  '191010000': {
    streets: [
      ['пр. Абая', 'Абай даңғылы'],
      ['4-й микрорайон', '4-шағынаудан'],
    ],
    venues: [
      ['team', 'Qonaev Hub'],
      ['camera', 'Капшагай Кадр', 1],
      ['sport', 'Qonaev Court', 1],
    ],
  },
  '231010000': {
    streets: [
      ['пр. Сатпаева', 'Сәтбаев даңғылы'],
      ['мкр. Нурсая', 'Нұрсая шағынауданы'],
    ],
    venues: [
      ['team', 'Zhaiyq Space'],
      ['podcast', 'Atyrau On Air', 1],
      ['art', 'Jaiyq Gallery', 1],
    ],
  },
  '271010000': {
    streets: [
      ['пр. Достык-Дружба', 'Достық-Дружба даңғылы'],
      ['ул. Мухита', 'Мұхит көшесі'],
    ],
    venues: [
      ['team', 'Oral Hub'],
      ['music', 'Ural Saz', 1, 'sound'],
      ['camera', 'Zhaiyq Frame', 1],
    ],
  },
  '311010000': {
    streets: [
      ['пр. Толе би', 'Төле би даңғылы'],
      ['ул. Байзак батыра', 'Байзақ батыр көшесі'],
    ],
    venues: [
      ['events', 'Taraz Sahna'],
      ['team', 'Talas Hub', 1],
      ['art', 'Talas Gallery', 1],
    ],
  },
  '331010000': {
    streets: [
      ['ул. Кабанбай батыра', 'Қабанбай батыр көшесі'],
      ['ул. Жансугурова', 'Жансүгіров көшесі'],
    ],
    venues: [
      ['art', 'Zhetysu Art'],
      ['team', 'Jetisu Hub', 1],
      ['camera', 'Кадр Жетісу', 1],
    ],
  },
  '391010000': {
    streets: [
      ['пр. Абая', 'Абай даңғылы'],
      ['ул. Байтурсынова', 'Байтұрсынов көшесі'],
    ],
    venues: [
      ['lab', 'Tobyl Maker'],
      ['team', 'Kostanay Hub', 1],
      ['sport', 'Tobyl Court', 1],
    ],
  },
  '431010000': {
    streets: [
      ['ул. Айтеке би', 'Әйтеке би көшесі'],
      ['пр. Абая', 'Абай даңғылы'],
    ],
    venues: [
      ['music', 'Syr Sound'],
      ['team', 'Syr Hub', 1],
      ['podcast', 'Syr On Air', 1],
    ],
  },
  '471010000': {
    streets: [
      ['14-й микрорайон', '14-шағынаудан'],
      ['17-й микрорайон', '17-шағынаудан'],
    ],
    venues: [
      ['camera', 'Caspian Frame'],
      ['team', 'Caspian Hub', 1],
      ['art', 'Kaspiy Gallery', 1, 'gallery'],
    ],
  },
  '551010000': {
    streets: [
      ['ул. Торайгырова', 'Торайғыров көшесі'],
      ['ул. Машхура Жусупа', 'Мәшһүр Жүсіп көшесі'],
    ],
    venues: [
      ['music', 'Ertis Sound', 1, 'sound'],
      ['lab', 'Ertis Lab', 1],
      ['team', 'Pavlodar Hub'],
    ],
  },
  '591010000': {
    streets: [
      ['ул. Конституции Казахстана', 'Қазақстан Конституциясы көшесі'],
      ['ул. Интернациональная', 'Интернационал көшесі'],
    ],
    venues: [
      ['camera', 'Esil Frame', 1],
      ['events', 'Qyzyljar Hall'],
      ['team', 'Qyzyljar Hub', 1],
    ],
  },
  '611010000': {
    streets: [
      ['пр. Тауке хана', 'Тәуке хан даңғылы'],
      ['ул. Байбурт', 'Байбұрт көшесі'],
    ],
    venues: [
      ['art', 'Yasawi Art'],
      ['camera', 'Turkistan Frame', 1, 'lens'],
      ['events', 'Turan Hall', 1],
    ],
  },
  '621010000': {
    streets: [
      ['пр. Алаша хана', 'Алаша хан даңғылы'],
      ['пр. Абая', 'Абай даңғылы'],
    ],
    venues: [
      ['team', 'Ulytau Hub'],
      ['music', 'Jez Sound', 1],
      ['lab', 'Jez Maker', 1],
    ],
  },
  '631010000': {
    streets: [
      ['пр. Абая', 'Абай даңғылы'],
      ['ул. Казахстан', 'Қазақстан көшесі'],
    ],
    venues: [
      ['team', 'Altai Hub'],
      ['lab', 'Altai Maker', 1],
      ['camera', 'Altai Frame', 1, 'lens'],
    ],
  },
}
