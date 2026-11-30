# Mini Shop

SPA інтернет-магазину: каталог товарів із пошуком, категоріями, сортуванням і пагінацією, сторінка товару, кошик, обране та оформлення замовлення. Дані беруться з публічного API [DummyJSON](https://dummyjson.com).

**Предметна область:** інтернет-магазин (тема №1 «Mini Shop»).
**Deployed version:** https://novileorange.github.io/WebMiniShop/ 
**Демо-вхід** (потрібен для оформлення замовлення): `emilys` / `emilyspass`

## Запуск

Потрібен Node.js 22.22.2 або новіший (версія зафіксована в `.nvmrc`).

```bash
npm run dev
```

| Команда | Призначення |
|---|---|
| `npm run lint` | ESLint |
| `npm run typecheck` | перевірка TypeScript |
| `npm test` | тести (Vitest + React Testing Library) |
| `npm run build` | продакшн-збірка |

## Стек

React 19, TypeScript, React Router, TanStack Query, Zustand, React Hook Form + Zod, Bootstrap 5 (єдиний підхід до стилізації).

## Архітектура

Обрано **type-first**: код розкладено за технічною відповідальністю. Так межі між шарами видно з дерева папок, а дані завжди йдуть в одному напрямку:

```
API -> httpClient -> Repository -> mapper (DTO -> модель) -> хук TanStack Query -> компонент
```

| Папка | Відповідальність |
|---|---|
| `api/` | уся HTTP-логіка: `fetch`, query params, `AbortSignal`, помилка `HttpError` зі `status` |
| `types/` | DTO: формат відповідей DummyJSON (використовується лише в data-access) |
| `models/` | доменні моделі, з якими працює UI |
| `mappers/` | перетворення DTO на моделі (наприклад, ціна зі знижкою `finalPrice`) |
| `repositories/` | **Repository**: інтерфейс + реалізація для DummyJSON (Product, Category, Order, Auth) |
| `hooks/` | запити й mutation на TanStack Query, `queryKeys` |
| `stores/` | client/UI state на Zustand |
| `schemas/` | Zod-схеми форм |
| `components/`, `pages/`, `router/` | UI, сторінки, маршрути |

Напрямок залежностей: `pages -> components -> hooks -> repositories -> api`. UI не знає ні про HTTP, ні про формат DTO: усе, що не збігається з моделлю, ізольовано в mapper-ах.

## Server state і client state

**Server state — TanStack Query** (через Repository): товари (список, деталі, схожі), категорії, створення замовлення (`useCreateOrder`). Кеш і стани `pending / error / success` дає Query, власних копій цих даних у сторінках немає.

**Client/UI state — Zustand:**

| Store | Що зберігає | Persist |
|---|---|---|
| `cartStore` | позиції кошика зі знімком назви, ціни та залишку | так |
| `favoritesStore` | лише `id` обраних товарів | так |
| `uiStore` | тема | так |
| `authStore` | токен і користувач | так |
| `toastStore` | тимчасові сповіщення | ні |

Чому так розділено:
- Кошик, обране, тема й сесія належать клієнту і мають пережити перезавантаження, тому вони в Zustand з `persist`.
- Обране зберігає тільки `id`, а товари беруться з кешу Query: дані не дублюються.
- Ціна в кошику є знімком: вона має бути стабільною до оформлення замовлення.
- Фільтри каталогу (`?q=&category=&sort=&page=`) живуть в URL, а не в store: їх можна відкрити за посиланням.
- DummyJSON не зберігає зміни, тому після mutation інвалідувати серверні запити нічого. Після успішного замовлення оновлюється лише client state: кошик очищується в `onSuccess`.

## Маршрути

| Шлях | Опис |
|---|---|
| `/` | головна: категорії та підбірки |
| `/products` | каталог з пошуком, фільтром, сортуванням і пагінацією |
| `/products/:id` | деталі товару та «Схожі товари» |
| `/favorites` | обране |
| `/cart` | кошик |
| `/checkout` | оформлення замовлення (лише після входу) |
| `/login` | вхід |

## Що реалізовано за вимогами лаби

- **Дві пов'язані server-сутності:** товари й категорії; замовлення (`POST /carts/add`) посилаються на товари.
- **Список і деталі, dynamic route, query-params:** `/products`, `/products/:id`.
- **Пошук (у хедері), фільтр за категорією, сортування, пагінація.**
- **Mutation:** оформлення замовлення з pending-станом, помилкою та повтором.
- **Дві форми (React Hook Form + Zod):** вхід і оформлення замовлення (адреса обов'язкова, крім самовивозу).
- **Zustand + persistence, Repository, повторно використовувані компоненти** (`ProductCard`, `Pagination`, `FormField`, `EmptyState` та інші).
- **Async UX:** loading, error з повтором, empty, success; помилки роутера та lazy-чанків ловить `RouteErrorPage`.
- **Без `alert`:** повідомлення через toast.

## Розширення

1. Темна тема з persistence.
2. Авторизація: захищений `/checkout`, Bearer-токен у запитах, завершення сесії при відповіді 401.
3. Lazy routes (code splitting сторінок).
4. Dependent query: «Схожі товари» стартують після завантаження товару.
5. Component та unit тести.

## Тести та CI

`npm test` покриває HTTP-клієнт, mappers, Zod-схеми, `cartStore`, URL-стан каталогу (`useCatalogParams`), пошук у хедері, компоненти (`Pagination`, `ProductGrid`, `AddToCartButton`, `CartItemRow` та інші), `RouteErrorPage` і dependent query.

GitHub Actions: `ci.yml` (lint, typecheck, test, build) на push у `main` і pull request; `deploy.yml` публікує збірку на GitHub Pages із `VITE_BASE=/<назва-репозиторію>/`. Для Vercel є `vercel.json` з rewrite на `index.html`.

## Обмеження DummyJSON

API імітує запис, але нічого не зберігає: замовлення «створюється», проте зникає. Контактні дані та доставка з форми на сервер не відправляються (API не має для них полів) і потрібні лише для валідації та підтвердження. Категорії й товари — демонстраційні, серед них є, наприклад, `vehicle`.
