# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Industrial procurement buyers, plant maintenance engineers, and OEM manufacturing teams sourcing custom machined metal parts, replacement spares, or repeatable batch components from technical drawings or physical samples.

## Product Purpose

Present Reshmi Engineering's 12 conventional Lathe Machine Processes and 15 CNC Machine Processes with clear technical capabilities so buyers can verify process fit and request fast job-work quotes via phone, WhatsApp, or direct inquiry form.

## Positioning

Dual shop-floor execution pairing skilled conventional lathe setups (turning, step/taper turning, single-point threading, knurling, boring, reaming) with repeatable multi-axis CNC machining (±0.005mm CNC repeatability) across prototypes and batch production runs (1 to 10,000+ parts).

## Operating Context

Buyers evaluate machining partners against technical prints (STEP, DXF, PDF) or worn sample parts, material grade availability (MS, SS 304/316, EN8/EN19/EN24, Brass, Bronze, Cast Iron, Aluminium), and inspection discipline (micrometers, internal bore gauges, thread pitch / Go-No-Go gauges), typically contacting the shop directly by phone or WhatsApp during working hours (Mon–Sat, 9:00 AM–7:00 PM).

## Capabilities and Constraints

- Next.js App Router web application (`src/app/`) with Tailwind CSS v4, DaisyUI, Radix/Shadcn UI primitives, Framer Motion, and Lucide icons.
- 27 documented machining processes split across two divisions (`lathe-machine-processes` and `cnc-machine-processes`) in `src/app/data/data.js`.
- Direct phone lines (`+91 63516 85210`, `+91 81548 14720`, `+91 95104 47276`), WhatsApp deep-links, and `/api/send-whatsapp` Twilio endpoint (requires env vars when active).
- Do not fabricate workshop addresses, ISO certifications, customer testimonials, or fixed unit prices not present in repository data.

## Brand Commitments

- Name: Reshmi Engineering (`DESIGN_GUIDE.md` preserved as design reference).
- Aesthetics: Cool-toned Industrial Steel, Cobalt Blue (`blue-600` / `#2563eb`) + Sky/Cyan (`sky-400` / `cyan-500`), light (`white` / `slate-50`) and dark (`slate-950` / `slate-900`) surfaces.
- Voice: Direct, accurate, workshop-grounded engineering terminology.

## Evidence on Hand

- `DESIGN_GUIDE.md` (color palette, aesthetic philosophy, 27-process scope)
- `src/app/data/data.js` (2 divisions, 27 process entries with specifications, features, applications, and rendered machine/category imagery under `public/categories/` and `public/products/`)
- `public/Hero.jpg` (machining floor hero photography)
- `src/lib/contacts.js` (verified phone numbers, hours, WhatsApp helper)

## Product Principles

- Keep technical capability and inspection facts clear, scannable, and honest without marketing hype.
- Make drawing-to-quote contact (WhatsApp, phone, inquiry form) effortless from every process and page without pop-up collisions or dead submissions.
- Maintain balanced light and dark workshop clarity across desktop and mobile viewports.
