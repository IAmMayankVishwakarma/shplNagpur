# SHPL Care Network: Design Notes

## 1. Goal
Ek high-trust, corporate healthcare ecosystem website (shplnagpur.com) jo 5 verticals ko ek hi brand ke neeche dikhaye: hospital, nursing home, pharmacy, consultancy, food/wellness. Audience: Nagpur ke patients aur unke parivaar, referring doctors, aur institutional clients.

## 2. Color Tokens (`styles/custom.css`)
| Token | Hex | Use |
|---|---|---|
| `--shpl-green` | `#2E7D32` | Primary buttons, links, active tab |
| `--shpl-green-dk` | `#1B5E20` | Hover state |
| `--shpl-sage` | `#F1F8F2` | Alternate section background, chips |
| `--shpl-ink` | `#1E2420` | Headings |
| (body) | `#4A4A4A` | Body text |
| `--shpl-forest` | `#18221B` | Dark Milestones/Timeline section |
| `--shpl-foot` | `#141A16` | Footer and utility bar |
| `--shpl-accent` | `#66BB6A` | Accents on dark backgrounds (counters, timeline dots, footer links) |

Navbar white (glass). Green sirf action aur emphasis ke liye use hota hai, taaki page calm aur clinical rahe.

## 3. Typography
- **Display:** Fraunces (serif), headings aur big counters. Warm, trustworthy, aur generic SaaS sans se alag.
- **Body:** Inter (sans), readable UI text.
- Heading scale `clamp()` se fluid. Body line length ~58ch (`.lead-narrow`).

## 4. Layout and Page Flow
```
Utility bar (contact, hours)
Sticky glass Navbar  [logo | links | Get In Touch]
Hero            left: headline + pills | right: green visual + 2 glass cards
Verticals       tabs + large panel (left), vertical list (right, desktop)
Journey (dark)  animated counters -> 2020-2023+ timeline
About           mission / vision, client logos, upcoming ventures
Footer          note + CTA | links | address, phone, email
```
Content left-aligned throughout; alternating white / sage / dark sections se rhythm banta hai.

## 5. Motion Principles
- **Ek orchestrated moment:** Hero ka staggered entrance (opacity + translateY) aur floating glass cards.
- **User-triggered:** vertical tab cross-fade, nav underline, button lift.
- **Scroll-triggered (once):** counters count up, timeline items slide in.
- Sirf `transform` aur `opacity` animate hote hain (GPU-friendly). `prefers-reduced-motion` me sab band.

## 6. Glassmorphism
`backdrop-filter: blur(14-16px)` + semi-transparent white. Navbar (scroll par zyada opaque) aur hero cards me use hota hai. Aur kahin nahi, taaki effect overused na lage.

## 7. Components
| Component | Job |
|---|---|
| `Navbar` | Utility bar, sticky glass nav, mobile collapse (Bootstrap JS) |
| `Hero` | Headline, since-2004 chip, quick-jump pills, visual cards |
| `VerticalsShowcase` | Accessible tabs (`role=tablist`), animated panel |
| `Milestones` | `useInView` + `animate` counters |
| `JourneyTimeline` | Vertical timeline, scroll reveal |
| `AboutVentures` | Mission, vision, client logo slots, upcoming ventures |
| `Footer` | Address, links, CTA |

## 8. Content / CMS Architecture
- Saara text/data `content/site.json` me hai. `data/siteContent.js` usko re-export karta hai (ek import path).
- `tina/config.js` ek `site` collection define karta hai jo har section ko cover karta hai.
- Har editable element par `data-tina-field={tinaField(obj, "field")}`, taaki visual editing me click-to-edit chale.
- `HomeClient` `useTina` ko wrap karta hai.

## 9. Accessibility Checklist
- Visible keyboard focus (`:focus-visible`)
- Tabs par ARIA roles
- Green-on-white aur white-on-green contrast AA ke andar
- Mobile-first Bootstrap grid, reduced-motion respect

## 10. Open Items
- Real logo (`public/logo.png`) aur hero image (`public/hero.jpg`)
- Real phone number, client logos, timeline copy
- FAQs aur Careers sections, contact form
- Tina Cloud credentials aur live-query wiring in `app/page.js`
