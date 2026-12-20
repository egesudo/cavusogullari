import { NavLink } from 'react-router-dom'
import { publishedCategories } from '../data'
import type { Category } from '../data/types'
import Icon, { type IconName } from './Icon'

const icons: Record<Category, IconName> = {
  'yas-pasta': 'pastaDilimi',
  'kuru-pasta': 'kurabiye',
  'sutlu-tatlilar': 'kase',
  'tatlilar-ekler': 'ekler',
  baklava: 'baklava',
}

/** Kategoriler arası geçiş: geri dönmeden diğer lezzetlere geçilir. Telefonda 2x2, hepsi görünür. */
export default function CategoryNav() {
  return (
    <nav aria-label="Kategoriler">
      <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
        {publishedCategories.map((c) => (
          <li key={c.slug}>
            <NavLink
              to={`/lezzetlerimiz/${c.slug}`}
              className={({ isActive }) =>
                `flex min-h-12 items-center gap-2 rounded-full border-2 px-3 font-semibold max-sm:text-[0.9375rem] sm:px-5 ${isActive ? 'border-granit-900 bg-granit-900 text-white' : 'border-mermer-300 bg-white hover:border-granit-700'}`
              }
            >
              <Icon name={icons[c.slug]} className="size-5 sm:size-6" />
              {c.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
