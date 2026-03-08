import {
  benefitIcon1,
  benefitIcon2,
  benefitIcon3,
  benefitIcon4,
  benefitImage2,
  chromecast,
  disc02,
  discord,
  discordBlack,
  facebook,
  figma,
  file02,
  framer,
  homeSmile,
  instagram,
  notification2,
  notification3,
  notification4,
  notion,
  photoshop,
  plusSquare,
  protopie,
  raindrop,
  recording01,
  recording03,
  roadmap1,
  roadmap2,
  roadmap3,
  roadmap4,
  searchMd,
  slack,
  sliders04,
  telegram,
  twitter,
  yourlogo,
} from "../assets";

export const navigation = [
  {
    id: "0",
    title: "Возможности",
    url: "#features",
  },
  {
    id: "1",
    title: "Тарифы",
    url: "#pricing",
  },
  {
    id: "2",
    title: "Как пользоваться",
    url: "#how-to-use",
  },
  {
    id: "3",
    title: "Roadmap",
    url: "#roadmap",
  },
  {
    id: "4",
    title: "Новый аккаунт",
    url: "#signup",
    onlyMobile: true,
  },
  {
    id: "5",
    title: "Войти",
    url: "#login",
    onlyMobile: true,
  },
];

export const heroIcons = [homeSmile, file02, searchMd, plusSquare];

export const notificationImages = [notification4, notification3, notification2];

export const companyLogos = [yourlogo, yourlogo, yourlogo, yourlogo, yourlogo];

export const brainwaveServices = [
  "Генерация изображений",
  "Улучшение фото",
  "Бесшовная интеграция",
];

export const brainwaveServicesIcons = [
  recording03,
  recording01,
  disc02,
  chromecast,
  sliders04,
];

export const roadmap = [
  {
    id: "0",
    title: "Распознавание голоса",
    text: "Включите чатботу возможность понимать и отвечать на голосовые команды, что облегчит пользователям взаимодействие с приложением без помощи рук.",
    date: "May 2023",
    status: "done",
    imageUrl: roadmap1,
    colorful: true,
  },
  {
    id: "1",
    title: "Геймификация",
    text: "Добавьте игровые элементы, такие как значки или таблицы лидеров, чтобы стимулировать пользователей чаще взаимодействовать с чатботом.",
    date: "May 2023",
    status: "progress",
    imageUrl: roadmap2,
  },
  {
    id: "2",
    title: "Настройка чатбота",
    text: "Позвольте пользователям настраивать внешний вид и поведение чатбота, делая его более увлекательным и интересным для взаимодействия.",
    date: "May 2023",
    status: "done",
    imageUrl: roadmap3,
  },
  {
    id: "3",
    title: "Интеграция с API",
    text: "Позвольте чатботу получать доступ к внешним источникам данных, таким как погодные API или новостные API, для предоставления более релевантных рекомендаций.",
    date: "May 2023",
    status: "progress",
    imageUrl: roadmap4,
  },
];

export const collabText =
  "С умной автоматизацией и первоклассной безопасностью — идеальное решение для команд, стремящихся работать эффективнее.";

export const collabContent = [
  {
    id: "0",
    title: "Бесшовная интеграция",
    text: collabText,
  },
  {
    id: "1",
    title: "Умная автоматизация",
  },
  {
    id: "2",
    title: "Первоклассная безопасность",
  },
];

export const collabApps = [
  {
    id: "0",
    title: "Figma",
    icon: figma,
    width: 26,
    height: 36,
  },
  {
    id: "1",
    title: "Notion",
    icon: notion,
    width: 34,
    height: 36,
  },
  {
    id: "2",
    title: "Discord",
    icon: discord,
    width: 36,
    height: 28,
  },
  {
    id: "3",
    title: "Slack",
    icon: slack,
    width: 34,
    height: 35,
  },
  {
    id: "4",
    title: "Photoshop",
    icon: photoshop,
    width: 34,
    height: 34,
  },
  {
    id: "5",
    title: "Protopie",
    icon: protopie,
    width: 34,
    height: 34,
  },
  {
    id: "6",
    title: "Framer",
    icon: framer,
    width: 26,
    height: 34,
  },
  {
    id: "7",
    title: "Raindrop",
    icon: raindrop,
    width: 38,
    height: 32,
  },
];

export const pricing = [
  {
    id: "0",
    title: "Базовый",
    description: "AI-чатбот, персонализированные рекомендации",
    price: "0",
    features: [
      "AI-чатбот, который понимает ваши запросы",
      "Персонализированные рекомендации на основе ваших предпочтений",
      "Возможность изучить приложение и его функции без каких-либо затрат",
    ],
  },
  {
    id: "1",
    title: "Премиум",
    description: "Расширенный AI-чатбот, приоритетная поддержка, аналитическая панель",
    price: "9.99",
    features: [
      "Расширенный AI-чатбот, понимающий сложные запросы",
      "Аналитическая панель для отслеживания ваших диалогов",
      "Приоритетная поддержка для быстрого решения вопросов",
    ],
  },
  {
    id: "2",
    title: "Корпоративный",
    description: "Индивидуальный AI-чатбот, расширенная аналитика, выделенный аккаунт",
    price: null,
    features: [
      "AI-чатбот, который понимает ваши запросы",
      "Персонализированные рекомендации на основе ваших предпочтений",
      "Возможность изучить приложение и его функции без каких-либо затрат",
    ],
  },
];

export const benefits = [
  {
    id: "0",
    title: "Задавайте любые вопросы",
    text: "Позволяет пользователям быстро находить ответы на свои вопросы, не тратя время на поиск в нескольких источниках.",
    backgroundUrl: "./src/assets/benefits/card-1.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "1",
    title: "Улучшайте каждый день",
    text: "Приложение использует обработку естественного языка для понимания запросов пользователей и предоставления точных и релевантных ответов.",
    backgroundUrl: "./src/assets/benefits/card-2.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "2",
    title: "Подключайтесь отовсюду",
    text: "Подключайтесь к AI-чатботу из любого места, с любого устройства, делая его более доступным и удобным.",
    backgroundUrl: "./src/assets/benefits/card-3.svg",
    iconUrl: benefitIcon3,
    imageUrl: benefitImage2,
  },
  {
    id: "3",
    title: "Быстрый отклик",
    text: "Позволяет пользователям быстро находить ответы на свои вопросы, не тратя время на поиск в нескольких источниках.",
    backgroundUrl: "./src/assets/benefits/card-4.svg",
    iconUrl: benefitIcon4,
    imageUrl: benefitImage2,
    light: true,
  },
  {
    id: "4",
    title: "Задавайте любые вопросы",
    text: "Позволяет пользователям быстро находить ответы на свои вопросы, не тратя время на поиск в нескольких источниках.",
    backgroundUrl: "./src/assets/benefits/card-5.svg",
    iconUrl: benefitIcon1,
    imageUrl: benefitImage2,
  },
  {
    id: "5",
    title: "Улучшайте каждый день",
    text: "Приложение использует обработку естественного языка для понимания запросов пользователей и предоставления точных и релевантных ответов.",
    backgroundUrl: "./src/assets/benefits/card-6.svg",
    iconUrl: benefitIcon2,
    imageUrl: benefitImage2,
  },
];

export const socials = [
  {
    id: "0",
    title: "Discord",
    iconUrl: discordBlack,
    url: "#",
  },
  {
    id: "1",
    title: "Twitter",
    iconUrl: twitter,
    url: "#",
  },
  {
    id: "2",
    title: "Instagram",
    iconUrl: instagram,
    url: "#",
  },
  {
    id: "3",
    title: "Telegram",
    iconUrl: telegram,
    url: "#",
  },
  {
    id: "4",
    title: "Facebook",
    iconUrl: facebook,
    url: "#",
  },
];