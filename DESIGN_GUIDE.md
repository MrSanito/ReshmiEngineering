# Design Blueprint: Reshmi Engineering

Keep this document in the codebase as the source of truth for the design and architecture of the Reshmi Engineering website.

## 1. Core Aesthetics & Philosophy
- **Style**: Modern, Industrial, High-Tech, Precision Machining.
- **Tone**: Reliable, Accurate, Technical.
- **Key Visual Elements**: Smooth gradients, glassmorphism navigation, high-contrast dark/light modes, and subtle grid overlays.

## 2. Color Palette (OKLCH)
- **Main Accent (Orange)**: `oklch(0.646 0.222 41.116)` (Tailwind `orange-600`)
- **Dark Mode Background**: `oklch(0.145 0 0)` (`gray-950`)
- **Light Mode Background**: `oklch(1 0 0)` (`white`)

## 3. Core Service Scope
- **Lathe Machine Processes (12)**: Turning, Facing, Step Turning, Taper Turning, Thread Cutting, Grooving, Parting / Cut-Off, Knurling, Boring, Drilling, Chamfering, Reaming.
- **CNC Machine Processes (15)**: CNC Turning, CNC Facing, CNC Milling, CNC Drilling, CNC Boring, CNC Threading, CNC Grooving, CNC Parting, CNC Contour Machining, CNC Taper Turning, CNC Reaming, CNC Tapping, CNC Pocketing, CNC Profiling, CNC Multi-Axis Machining.

## 4. Technical Stack
- Next.js (App Router, Turbopack), Tailwind CSS v4, Radix UI / Shadcn primitives, Lucide React.
