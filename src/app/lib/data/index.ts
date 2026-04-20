export interface Service {
  icon: string
  name: string
  desc: string
  price: number
}

export interface Product {
  id: number
  brand: string
  name: string
  slug: string
  desc: string
  price: number
  badge: string | null
  img: string
  category: 'pomade' | 'oil' | 'shampoo' | 'cream' | 'set'
}

export const SERVICES: Service[] = [
  { icon: '✂', name: 'Класична стрижка', desc: 'Стрижка машинкою та ножицями. Миття голови, укладання.', price: 350 },
  { icon: '🪒', name: 'Стрижка + борода', desc: 'Комплекс: стрижка, оформлення бороди, догляд за шкірою.', price: 550 },
  { icon: '🧔', name: 'Борода', desc: 'Оформлення, підстриження та моделювання бороди за вашим стилем.', price: 250 },
  { icon: '🪮', name: 'Королевське гоління', desc: 'Класичне гоління з гарячим рушником, піною та бритвою.', price: 300 },
  { icon: '💆', name: 'Масаж голови', desc: 'Розслаблюючий масаж голови. Знімає втому та покращує кровообіг.', price: 150 },
  { icon: '👑', name: 'VIP-комплекс', desc: 'Стрижка + борода + масаж + спа-догляд. Повний преміум.', price: 900 },
]

export const PRODUCTS: Product[] = [
  { id: 1, brand: 'American Crew', name: 'Помада Fiber', slug: 'pomade-fiber', desc: 'Сильна фіксація з матовим ефектом. Ідеальна для сучасних образів.', price: 420, badge: 'Хіт продажів', img: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=600&q=80', category: 'pomade' },
  { id: 2, brand: 'Proraso', name: 'Олія для бороди', slug: 'beard-oil', desc: "Пом'якшує і зволожує бороду та шкіру. Аромат сандалового дерева.", price: 380, badge: 'Новинка', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&q=80', category: 'oil' },
  { id: 3, brand: 'Redken', name: 'Шампунь для чоловіків', slug: 'mens-shampoo', desc: 'Глибоке очищення та зволоження. Підходить для щоденного використання.', price: 290, badge: null, img: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&q=80', category: 'shampoo' },
  { id: 4, brand: 'The Bluebeards Revenge', name: 'Крем для гоління', slug: 'shaving-cream', desc: "Формула з алое вера. Захищає від подразнення, забезпечує гладке гоління.", price: 340, badge: 'Вибір майстрів', img: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&q=80', category: 'cream' },
  { id: 5, brand: 'Baxter of California', name: 'Бальзам для бороди', slug: 'beard-balm', desc: 'Живлення та блиск. Містить масло аргани та ши.', price: 460, badge: null, img: 'https://images.unsplash.com/photo-1612257416648-11c22a6a1d36?w=600&q=80', category: 'oil' },
  { id: 6, brand: 'Captain Fawcett', name: 'Набір для бороди', slug: 'beard-kit', desc: 'Олія + розчіска + щітка. Преміум набір для повного догляду.', price: 890, badge: 'Лімітований набір', img: 'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=600&q=80', category: 'set' },
]

export const MARQUEE_ITEMS = [
  'Стрижки', 'Борода', 'Гоління', 'Масаж', 'Укладання',
  'Преміум Косметика', '24/7 Відчинено', 'Оболонь · Київ',
]

export const CONTACT = {
  address: 'Оболонський проспект, 40, Київ',
  phone: '+380738258528',
  phoneFormatted: '+38 (073) 825-85-28',
  hours: '24/7',
}
