# Angular Signals + Three.js Scroll Experience

A product-style landing page demonstrating how **Angular Signals**
can drive an imperative **Three.js WebGL renderer** using a
scroll-driven architecture.

## Demo
Scroll the right panel to rotate the 3D object rendered on the left.

## Tech Stack
- Angular (Standalone Components)
- Angular Signals (`signal`, `effect`)
- Three.js (Scene, Camera, Renderer)
- CSS Grid + Sticky Layout

## Architecture
Scroll → Signal → Effect → Three.js Render

- No animation loops
- No external animation libraries
- Fully reactive, signal-driven rendering

## Why this project
This project demonstrates modern Angular reactivity controlling
non-Angular systems (WebGL) in a clean and maintainable way.

## How to run
```bash
npm install
ng serve