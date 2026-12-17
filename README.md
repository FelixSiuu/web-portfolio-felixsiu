# Felix Siu portfolio

Public Next.js site (`felix-siu-profolio`) for the homepage, project index, and project detail pages. Profile and project content comes from the public API. The current package version is `0.6.0`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `/` redirects to `/en`.

Set the API origin before expecting live content. Copy the same origin the site already uses in Vercel (scheme and host only, no `/api/v1/public` suffix):

```bash
API_BASE_URL=https://your-api-origin.example
```

`API_BASE_URL` is server-only. If it is unset, the fetch client falls back to `NEXT_PUBLIC_API_BASE_URL`, so an existing Vercel project keeps working until the server variable is added. After `API_BASE_URL` is set, remove `NEXT_PUBLIC_API_BASE_URL` so the origin is not shipped to the browser.

## Rendering

`next.config.ts` sets `cacheComponents: true`. On Next.js 16.2 that flag is Partial Prerendering: Next prerenders a static shell, and uncached work inside `<Suspense>` streams on each request. `partialPrefetching` is not enabled because it is not part of 16.2.

Public GETs go through `apiGet` in `src/services/api.ts`. That helper calls `connection()` before `fetch`, so the build does not call the API and a failed build-time response cannot be frozen into the HTML. The shell (layout, hero copy, section titles, Working Style, and the contact pitch) is prerendered with a light skeleton in each API hole. Do not wrap these reads in `use cache`.

`/[lang]/projects/[slug]` does not export `generateStaticParams`. Under Cache Components that function must return at least one param, and filling it from the API would run during `next build`. Without it, the slug stays request-time data: the detail shell and skeleton are prerendered, and the article streams per visit. A missing project still uses `notFound()` inside that streamed boundary, which renders the not-found UI and adds `noindex`. The HTTP status stays 200 because the static shell is already sent. The locale segment is prerendered by `generateStaticParams` on the `[lang]` layout (`en`, `zh-HK`, `zh-CN`).

## Fetch client and errors

- No auth header, session, or login redirect.
- HTTP 2xx resolves to the JSON body as `BaseVo<T>`.
- Any other status rejects with `PublicApiError`. HTTP 500 is logged. The response body is not read.
- The client retries twice after the first attempt when the failure is a network error, a timeout, HTTP 408, HTTP 429, or HTTP 5xx. The pause before those retries is 200ms, then 400ms. Other 4xx responses are not retried. Each attempt aborts after 10 seconds.
- Profile helpers (`about`, `workingExperiences`, `coreSkills`, `education`, `contact`, `avatar`) catch that rejection and return `FailVo` with `code: 'UPSTREAM_UNAVAILABLE'`. Screens branch on `isSuccess` and show a fixed unavailable line. They do not render the backend `message`.
- A failed contact read keeps the `#contact` footer and replaces the link row with “Contact details are temporarily unavailable.” The home profile card still falls back to the name `Siu Chi Fai` and `/images/avatar_felixsiu.jpeg`. The global nav brand does not use that name.
- The contact message POST is not `apiGet`. It does not retry. A network failure, timeout, or HTTP 5xx shows “The message could not be sent. Please try again.” HTTP 429 with `code: "RATE_LIMITED"` shows the cooldown seconds from `data.cd`. The UI does not render the backend `message`.
- A failed project list shows an unavailable line. A successful empty list stays an empty grid. Project detail uses `notFound()` for HTTP 404 and for a 2xx `isSuccess: false` body. Any other failure shows an unavailable state on the page.

There is no resume blob client. `src/services/resume.service.ts` was unused and has been removed.

## Site layout

The locale layout renders one footer on every page, including `/{locale}`, `/{locale}/projects`, and `/{locale}/projects/[slug]`. The footer element is `id="contact"`, so `#contact` on that page still scrolls to it. The static pitch stays in the prerendered shell. Contact links stream inside `<Suspense>`.

The footer background is `#3d3d45`. Email, LinkedIn, and GitHub render as white circular icon buttons when the value is non-empty. A null or empty value stays hidden. There is no “Email Me” button. The home profile card still shows phone and email as text when those values are non-empty.

The footer message slot (`data-slot="contact-message"`) holds the contact form. Fields are name (required, at most 80 characters), email (required, must look like an email), subject (optional, at most 120 characters), and message (required, 10–2000 characters). A honeypot field named `website` is off-screen, `aria-hidden`, and removed from Tab order. The submit button is disabled while the request is in flight. Success clears the form. Validation errors sit on the fields. HTTP 429 shows the cooldown seconds.

`#featured-projects` on the home page has a “View more” text link to the right of the section title. It is a Next.js `Link` to `/{locale}/projects`, underlined, with `hover:text-zinc-600`. The visible label comes from the dictionary (`View more` in English).

The home page has no breadcrumb. `/{locale}/projects` shows the home and projects labels from the dictionary (`Home / Projects` in English). `/{locale}/projects/[slug]` shows home, projects, and the project name when the project loads, and the project-unavailable label when that read fails. A missing project renders the not-found label. The trail is `<nav aria-label="Breadcrumb">`. Ancestors are links to the same locale. The current page is not a link and has `aria-current="page"`.

## Global navigation

The locale layout renders a fixed global nav on every public page. It streams inside `<Suspense>`. The fallback is the same bar without a fetched brand and without an active page.

The brand is a link to the locale home. Its text is the contact `displayName` when that value is a non-empty string. A failed contact read, or a null or empty `displayName`, leaves the brand empty.

Primary links are Overview and Projects. Labels come from the path-locale dictionary. Overview is current on the locale home. Projects is current on the project index and on a project detail page. Both links keep the locale prefix already in the path. Contact is an in-page link to `#contact`.

The language switch lists `en`, `zh-HK`, and `zh-CN` under their native names: English, 繁體中文, and 简体中文. The current locale is marked. Choosing another locale keeps the rest of the path, the query string, and the hash, and replaces only the locale prefix with the canonical locale. On a wide screen the switch is a button and menu. On a narrow screen it is a list inside the menu panel, with Overview, Projects, and Contact above it.

## Copy and locale

Public pages are served under a locale path: `/en`, `/zh-HK`, and `/zh-CN`. `Locale` is `'en' | 'zh-HK' | 'zh-CN'`. `en` is the default.

The first path segment is matched case-insensitively, and `_` is treated as `-`. `zh_HK` and `ZH-hk` both resolve to the canonical locale `zh-HK`. `html lang` and the dictionary use that canonical locale. `getPathLocale()` reads it from the path. An unsupported prefix such as `/fr` is not redirected; the locale layout responds with not found.

`/`, `/projects`, and `/projects/{slug}` are the old unprefixed URLs. They redirect to the same path under `/en` (`/en`, `/en/projects`, and `/en/projects/{slug}`). The redirect keeps the query string.

Public UI strings live in `src/i18n` as three dictionaries: `en`, `zh-HK`, and `zh-CN`. `en` defines the dictionary shape. `getDictionary` returns the dictionary for the path locale.

Noto Sans stays the primary sans face (`--font-sans`). Noto Sans SC is loaded behind it, and behind the heading face, as `--font-noto-sans-sc`. Traditional and Simplified Chinese glyphs use Noto Sans SC. Preload is off, so an English page does not download that face up front.

Public API reads send this path locale as the `lang` query parameter. See Public API.

## Public API

Base URL: `{API_BASE_URL}/api/v1/public`. The username segment is `felix`. Every response body uses `BaseVo<T>`:

| | |
| --- | --- |
| Success | `isSuccess: true`, `code: "OK"`, `message: string`, `data: T` |
| Failure | `isSuccess: false`, `code: string`, `message: string`, `data: null` |

GET responses follow that envelope. The message POST below is the exception: success and HTTP 429 both put `CoolDownVo` in `data`.

Public reads use `apiGet`. Each GET adds `lang` set to the path locale (`en`, `zh-HK`, or `zh-CN`). A project list on `/en` is `/felix/projects?featured=true&lang=en`. The same list on `/zh-HK` or `/zh-CN` sends that locale as `lang`. Reads with no other query, such as `/felix/about`, are sent as `/felix/about?lang={locale}`. The message POST does not add `lang`.

| GET | `data` |
| --- | --- |
| `/felix/about` | `About[]` |
| `/felix/workingExperiences` | `WorkingExperience[]` |
| `/felix/coreSkills` | `CoreSkill[]` |
| `/felix/education` | `Education[]` (helper only; no screen reads it yet) |
| `/felix/contact` | `Contact` |
| `/felix/avatar` | `AvatarVo` |
| `/felix/projects?featured=true\|false` | `ProjectListResponse[]` |
| `/felix/projects/{slug}` | `ProjectDetailResponse` |

| POST | body | `data` |
| --- | --- | --- |
| `/felix/messages` | `{ name, email, subject?, message, website? }` | `CoolDownVo` |

`POST /felix/messages` is public: no login and no XSRF header. The site sends it from a Server Action, once, with the visitor `User-Agent`. It does not use `apiGet` and does not retry. `name`, `email`, and `message` are required. `subject` is optional. `website` is the honeypot; a non-empty value is still posted. Each attempt aborts after 30 seconds.

`CoolDownVo`: `{ cd: number }`. HTTP 2xx with `isSuccess: true` and `code: "OK"` is success, and `data.cd` is the cooldown. HTTP 429 uses `code: "RATE_LIMITED"` and `data.cd` as the remaining seconds. The form shows that number. Other failures are a fixed unavailable line.

`About`: `id`, `paragraph`, `createTime`, `updateTIme`.

`CoreSkill`: `id`, `summary`, `details` (comma-separated labels), `createTime`, `updateTime`.

`WorkingExperience`: `id`, `startDate`, `endDate` (null means the current role), `jobTitle`, `company`, `location`, `createTime`, `updateTime`, `keyResponsibilities[]` of `{ id, workingId, title, responsibility }`. The homepage shows the first three roles and the first responsibility as the highlight.

`Education`: `id`, `startDate`, `endDate`, `institution`, `degree`, `major`, `location`.

`Contact`: `displayName`, `title`, `email`, `phone`, `address`, `socialLinks` (`github` and `linkedin`, or null). The global nav brand is `displayName` when it is non-empty. The home profile card shows `displayName`, and falls back to `Siu Chi Fai` when it is missing. That card shows phone and email when the value is non-empty. The footer shows email, LinkedIn, and GitHub as icon buttons when the value is non-empty. `title` and `address` are not rendered. There is no `publicMap` filter.

`AvatarVo`: `{ url }`.

`ProjectImageVo`: `{ url, caption }`. A missing or blank `heroImage.url` uses `/images/project-placeholder-image.jpg` with alt text `Just a Cat`. A non-empty caption is the image alt, and the detail page also prints it under the image.

`ProjectListResponse`: `slug`, `sortOrder`, `name`, `value`, `summary`, `stacks` (pre-sorted string list, mapped to `stack` in the UI), `featured`, optional `heroImage`, `createTime`, `updateTime`.

`ProjectDetailResponse` adds optional `role`, `duration`, `challenge`, `solution`, `impact`, `liveUrl`, and `repoUrl`. Empty challenge, solution, and impact fall back to the existing placeholder sentences. Empty role and duration fall back to `Frontend Engineer` and `TBD`.
