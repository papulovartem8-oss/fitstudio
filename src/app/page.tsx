import Image from "next/image";

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 10L8.5 13.5L15 7" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const scheduleData = [
  { time: "09:00 – 10:00", name: "Йога", trainer: "Анастасия", room: "Зал 1", avatar: "/images/trainer-anastasia.svg" },
  { time: "10:30 – 11:30", name: "Пилатес", trainer: "Мария", room: "Зал 2", avatar: "/images/trainer-maria.svg" },
  { time: "12:00 – 13:00", name: "Функциональный тренинг", trainer: "Иван", room: "Зал 1", avatar: "/images/trainer-ivan.svg" },
  { time: "18:30 – 19:30", name: "Силовая тренировка", trainer: "Алексей", room: "Зал 2", avatar: "/images/trainer-alexey.svg" },
  { time: "20:00 – 21:00", name: "Стретчинг", trainer: "Анастасия", room: "Зал 1", avatar: "/images/trainer-anastasia.svg" },
];

const days = [
  { day: "Пн", date: "27.05", active: true },
  { day: "Вт", date: "28.05", active: false },
  { day: "Ср", date: "29.05", active: false },
  { day: "Чт", date: "30.05", active: false },
  { day: "Пт", date: "31.05", active: false },
  { day: "Сб", date: "01.06", active: false },
  { day: "Вс", date: "02.06", active: false },
];

const trainers = [
  { name: "Анастасия", specialty: "Йога, Стретчинг", image: "/images/trainer-anastasia.svg" },
  { name: "Мария", specialty: "Пилатес, Барре", image: "/images/trainer-maria.svg" },
  { name: "Иван", specialty: "Функциональный тренинг", image: "/images/trainer-ivan.svg" },
  { name: "Алексей", specialty: "Силовые тренировки", image: "/images/trainer-alexey.svg" },
];

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between">
        <a href="#" className="flex items-center gap-0 text-xl font-bold text-[#1A1A2E]">
          <span className="text-[#7C3AED] font-black">Fit</span>
          <span className="font-semibold">Studio</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#schedule" className="text-sm text-gray-600 hover:text-[#7C3AED] transition-colors">Расписание</a>
          <a href="#trainers" className="text-sm text-gray-600 hover:text-[#7C3AED] transition-colors">Тренеры</a>
          <a href="#pricing" className="text-sm text-gray-600 hover:text-[#7C3AED] transition-colors">Тарифы</a>
          <a href="#promo" className="text-sm text-gray-600 hover:text-[#7C3AED] transition-colors">Акции</a>
          <a href="#about" className="text-sm text-gray-600 hover:text-[#7C3AED] transition-colors">О нас</a>
        </nav>
        <a
          href="#cabinet"
          className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-lg bg-[#7C3AED] text-white text-sm font-medium hover:bg-[#6D28D9] transition-colors"
        >
          Личный кабинет
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-20 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 max-w-xl">
          <p className="text-[#7C3AED] font-semibold text-sm uppercase tracking-widest mb-4">Фитнес-студия</p>
          <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6">
            ТВОЙ РИТМ.
            <br />
            <span className="text-[#7C3AED]">ТВОЯ ФОРМА.</span>
          </h1>
          <p className="text-gray-500 text-lg mb-8 leading-relaxed">
            Групповые тренировки, персональный подход
            <br />
            и поддержка на каждом этапе
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#trial"
              className="inline-flex items-center px-7 py-3.5 rounded-lg bg-[#7C3AED] text-white font-medium hover:bg-[#6D28D9] transition-colors"
            >
              Записаться на тренировку
            </a>
            <a
              href="#about"
              className="inline-flex items-center px-7 py-3.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors"
            >
              Подробнее о студии
            </a>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-[480px]">
            <Image
              src="/images/hero-woman.svg"
              alt="Фитнес тренировка"
              width={480}
              height={560}
              className="w-full h-auto rounded-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Schedule() {
  return (
    <section id="schedule" className="bg-white py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold uppercase">Расписание тренировок</h2>
          <a href="#" className="hidden sm:inline-flex items-center gap-1 text-[#7C3AED] text-sm font-medium hover:underline">
            Смотреть все <ArrowRight />
          </a>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {days.map((d) => (
            <button
              key={d.date}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                d.active
                  ? "bg-[#7C3AED] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {d.day} {d.date}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <tbody>
              {scheduleData.map((item, i) => (
                <tr key={i} className="border-b border-gray-100 last:border-0">
                  <td className="py-4 pr-4 text-sm text-gray-500 w-[140px] whitespace-nowrap">{item.time}</td>
                  <td className="py-4 pr-4 text-sm font-semibold text-[#1A1A2E] w-[220px]">{item.name}</td>
                  <td className="py-4 pr-4 w-[180px]">
                    <div className="flex items-center gap-3">
                      <Image
                        src={item.avatar}
                        alt={item.trainer}
                        width={32}
                        height={32}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-sm text-gray-600">{item.trainer}</span>
                    </div>
                  </td>
                  <td className="py-4 pr-4 text-sm text-gray-500 w-[80px]">{item.room}</td>
                  <td className="py-4 text-right">
                    <button className="px-5 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors">
                      Записаться
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Trainers() {
  return (
    <section id="trainers" className="bg-white py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl md:text-3xl font-bold uppercase">Наши тренеры</h2>
          <a href="#" className="hidden sm:inline-flex items-center gap-1 text-[#7C3AED] text-sm font-medium hover:underline">
            Смотреть всех <ArrowRight />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trainers.map((t) => (
            <div key={t.name} className="group">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[3/4]">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-bold text-[#1A1A2E] mb-1">{t.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{t.specialty}</p>
              <a href="#" className="inline-flex items-center gap-1 text-[#7C3AED] text-sm font-medium hover:underline">
                Подробнее <ArrowRight />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="bg-[#F9FAFB] py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold uppercase text-center mb-12">Тарифы</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-[960px] mx-auto">
          {/* Разовый визит */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200 flex flex-col">
            <h3 className="text-lg font-semibold text-center mb-2">Разовый визит</h3>
            <p className="text-4xl font-black text-center mb-1">800 ₽</p>
            <p className="text-sm text-gray-400 text-center mb-6">Одна тренировка</p>
            <div className="space-y-3 mb-8 flex-1">
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span className="text-sm text-gray-600">Доступ ко всем направлениям</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span className="text-sm text-gray-600">Разовое посещение</span>
              </div>
            </div>
            <button className="w-full py-3 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors">
              Выбрать
            </button>
          </div>

          {/* Абонемент - Popular */}
          <div className="bg-white rounded-2xl p-8 border-2 border-[#7C3AED] flex flex-col relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#7C3AED] text-white text-xs font-semibold px-4 py-1 rounded-full">
              Популярный
            </div>
            <h3 className="text-lg font-semibold text-center mb-2">Абонемент на 8 занятий</h3>
            <p className="text-4xl font-black text-center text-[#7C3AED] mb-1">4 800 ₽</p>
            <p className="text-sm text-gray-400 text-center mb-6">600 ₽ за занятие</p>
            <div className="space-y-3 mb-8 flex-1">
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span className="text-sm text-gray-600">Доступ ко всем направлениям</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span className="text-sm text-gray-600">Действует 30 дней</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span className="text-sm text-gray-600">Заморозка 7 дней</span>
              </div>
            </div>
            <button className="w-full py-3 rounded-lg bg-[#7C3AED] text-white text-sm font-medium hover:bg-[#6D28D9] transition-colors">
              Выбрать
            </button>
          </div>

          {/* Безлимитный */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200 flex flex-col">
            <h3 className="text-lg font-semibold text-center mb-2">Безлимитный</h3>
            <p className="text-4xl font-black text-center mb-1">7 900 ₽</p>
            <p className="text-sm text-gray-400 text-center mb-6">30 дней</p>
            <div className="space-y-3 mb-8 flex-1">
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span className="text-sm text-gray-600">Безлимитное посещение</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span className="text-sm text-gray-600">Доступ ко всем направлениям</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span className="text-sm text-gray-600">Заморозка 14 дней</span>
              </div>
            </div>
            <button className="w-full py-3 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors">
              Выбрать
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-400 mt-8 flex items-center justify-center gap-1">
          Все абонементы можно приобрести в рассрочку
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="8" cy="8" r="7" stroke="#9CA3AF" strokeWidth="1.5"/>
            <path d="M8 7V11" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="8" cy="5" r="0.75" fill="#9CA3AF"/>
          </svg>
        </p>
      </div>
    </section>
  );
}

function TrialTraining() {
  return (
    <section id="trial" className="bg-white py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="bg-[#F9FAFB] rounded-3xl overflow-hidden flex flex-col md:flex-row items-center">
          <div className="flex-1 p-10 md:p-14">
            <h2 className="text-2xl md:text-3xl font-bold uppercase mb-4">
              Пробная тренировка – бесплатно!
            </h2>
            <p className="text-gray-500 mb-3">Познакомьтесь со студией, тренерами и атмосферой.</p>
            <p className="text-gray-500 mb-8">Оставьте заявку и приходите на бесплатную тренировку.</p>
            <a
              href="#"
              className="inline-flex items-center px-7 py-3.5 rounded-lg bg-[#7C3AED] text-white font-medium hover:bg-[#6D28D9] transition-colors"
            >
              Записаться на пробную
            </a>
          </div>
          <div className="flex-1 flex justify-center p-6">
            <Image
              src="/images/trial.svg"
              alt="Пробная тренировка"
              width={400}
              height={320}
              className="w-full max-w-[400px] h-auto rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Promo() {
  return (
    <section id="promo" className="bg-white py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="bg-gradient-to-r from-purple-50 to-violet-50 border border-purple-100 rounded-3xl overflow-hidden flex flex-col md:flex-row items-center p-10 md:p-14">
          <div className="flex-1">
            <span className="inline-block bg-yellow-400 text-yellow-900 text-xs font-bold uppercase px-3 py-1 rounded-full mb-4">
              Акция для новичков
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Скидка 20% на первый абонемент!
            </h2>
            <p className="text-gray-500">
              Только для новых клиентов. Успейте воспользоваться предложением.
            </p>
          </div>
          <div className="flex-shrink-0 mt-6 md:mt-0">
            <span className="text-8xl md:text-9xl font-black text-[#7C3AED]/20 select-none">-20%</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function PersonalCabinet() {
  const features = [
    { icon: "📅", text: "Расписание и записи" },
    { icon: "📋", text: "История посещений" },
    { icon: "💳", text: "Ваши абонементы" },
    { icon: "👤", text: "Личные данные" },
    { icon: "🔔", text: "Уведомления" },
  ];

  return (
    <section id="cabinet" className="bg-[#F9FAFB] py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold uppercase mb-8">Личный кабинет</h2>
            <div className="space-y-4">
              {features.map((f) => (
                <div key={f.text} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#EDE9FE] flex items-center justify-center text-lg">
                    {f.icon}
                  </div>
                  <span className="text-gray-700">{f.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-shrink-0">
            <Image
              src="/images/phone-mockup.svg"
              alt="Мобильное приложение"
              width={240}
              height={460}
              className="w-[240px] h-auto drop-shadow-2xl"
            />
          </div>

          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold uppercase mb-4">Онлайн-оплата</h2>
            <p className="text-gray-500 mb-6">
              Оплачивайте абонементы и услуги удобным способом онлайн.
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <div className="h-10 px-4 bg-white rounded-lg border border-gray-200 flex items-center">
                <span className="font-bold text-[#1A1F71] text-sm tracking-tight">VISA</span>
              </div>
              <div className="h-10 px-3 bg-white rounded-lg border border-gray-200 flex items-center gap-0">
                <svg width="36" height="22" viewBox="0 0 36 22">
                  <circle cx="11" cy="11" r="9" fill="#EB001B" opacity="0.9"/>
                  <circle cx="25" cy="11" r="9" fill="#F79E1B" opacity="0.9"/>
                  <path d="M18 4.5a9 9 0 010 13 9 9 0 000-13z" fill="#FF5F00" opacity="0.9"/>
                </svg>
              </div>
              <div className="h-10 px-4 bg-white rounded-lg border border-gray-200 flex items-center">
                <span className="font-bold text-[#0F754E] text-sm">МИР</span>
              </div>
              <div className="h-10 px-4 bg-white rounded-lg border border-gray-200 flex items-center">
                <span className="font-semibold text-black text-sm"> Pay</span>
              </div>
            </div>
            <a
              href="#"
              className="inline-flex items-center px-7 py-3.5 rounded-lg bg-[#7C3AED] text-white font-medium hover:bg-[#6D28D9] transition-colors"
            >
              Перейти к оплате
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1A1A2E] text-white py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div>
            <a href="#" className="text-xl font-bold mb-4 inline-block">
              <span className="text-[#7C3AED] font-black">Fit</span>
              <span className="font-semibold">Studio</span>
            </a>
            <p className="text-gray-400 text-sm">© 2024 FitStudio. Все права защищены.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">Навигация</h4>
            <ul className="space-y-2">
              <li><a href="#schedule" className="text-gray-400 text-sm hover:text-white transition-colors">Расписание</a></li>
              <li><a href="#trainers" className="text-gray-400 text-sm hover:text-white transition-colors">Тренеры</a></li>
              <li><a href="#pricing" className="text-gray-400 text-sm hover:text-white transition-colors">Тарифы</a></li>
              <li><a href="#promo" className="text-gray-400 text-sm hover:text-white transition-colors">Акции</a></li>
              <li><a href="#about" className="text-gray-400 text-sm hover:text-white transition-colors">О нас</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">Контакты</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M14.5 11.5V13.5C14.5 13.78 14.28 14 14 14C7.37 14 2 8.63 2 2C2 1.72 2.22 1.5 2.5 1.5H4.5C4.78 1.5 5 1.72 5 2C5 2.89 5.15 3.75 5.42 4.55C5.49 4.77 5.43 5.01 5.27 5.17L3.91 6.53C5.13 8.87 7.13 10.87 9.47 12.09L10.83 10.73C10.99 10.57 11.23 10.51 11.45 10.58C12.25 10.85 13.11 11 14 11C14.28 11 14.5 11.22 14.5 11.5Z" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                +7 (999) 123-45-67
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 flex-shrink-0">
                  <path d="M8 1.5C5.52 1.5 3.5 3.52 3.5 6C3.5 9.5 8 14.5 8 14.5C8 14.5 12.5 9.5 12.5 6C12.5 3.52 10.48 1.5 8 1.5Z" stroke="#9CA3AF" strokeWidth="1.2"/>
                  <circle cx="8" cy="6" r="1.5" stroke="#9CA3AF" strokeWidth="1.2"/>
                </svg>
                г. Москва, ул. Спортивная, 12
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">Мы в соцсетях</h4>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#7C3AED] transition-colors" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <rect x="1.5" y="1.5" width="15" height="15" rx="4" stroke="white" strokeWidth="1.5"/>
                  <circle cx="9" cy="9" r="3.5" stroke="white" strokeWidth="1.5"/>
                  <circle cx="13.5" cy="4.5" r="1" fill="white"/>
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#7C3AED] transition-colors" aria-label="VKontakte">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <text x="3" y="13" fontFamily="sans-serif" fontWeight="700" fontSize="10" fill="white">VK</text>
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#7C3AED] transition-colors" aria-label="Telegram">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M15 3L7.5 10.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M15 3L10.5 15L7.5 10.5L3 9L15 3Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Schedule />
        <Trainers />
        <Pricing />
        <TrialTraining />
        <Promo />
        <PersonalCabinet />
      </main>
      <Footer />
    </>
  );
}
