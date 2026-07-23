# 🎬 Cinema · Enterprise-Grade React Movie Streaming Platform

---

![HOSTING](https://img.shields.io/badge/HOSTING-VERCEL-black?style=for-the-badge)
![FRONTEND](https://img.shields.io/badge/FRONTEND-REACT%2018-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![BUILD](https://img.shields.io/badge/BUILD-VITE-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![STYLING](https://img.shields.io/badge/STYLING-BOOTSTRAP%205-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![CAROUSEL](https://img.shields.io/badge/CAROUSEL-SWIPER.JS-6332F6?style=for-the-badge)
![DATA](https://img.shields.io/badge/DATA-JSON%20%2B%20JSON--SERVER-000000?style=for-the-badge)

---

## 📖 Executive Summary

**Cinema** is a high-performance, cinematic movie discovery and streaming platform engineered on **React 18** and **Vite**. The application delivers an immersive, Netflix-inspired browsing experience — connecting movie enthusiasts with featured releases, weekly schedules, trending titles, and editorial blog content through a polished, mobile-first single-page interface.

Built as a production-ready frontend showcase, the platform integrates **Swiper.js** coverflow carousels, genre-based filtering, dynamic hero banners, and a dual-mode authentication modal. Local JSON datasets power the catalog with optional **JSON Server** REST API support, enabling seamless transition from static demo to live backend integration — all wrapped in a dark, premium UI with responsive Bootstrap 5 layouts.

---

## 🖼️ Visual Tour

### Home & Hero Experience

<table>
  <tr>
    <td><img src="assets/1.png" alt="Hero banner with featured movie details" width="100%"/></td>
    <td><img src="assets/2.png" alt="Interactive coverflow movie carousel" width="100%"/></td>
  </tr>
</table>

The landing experience features a full-screen cinematic hero with dynamic movie metadata, Book / My List CTAs, release date overlays, and a 3D coverflow poster carousel powered by Swiper.js.

---

### Schedule & Movie Catalog

<table>
  <tr>
    <td><img src="assets/3.png" alt="Opening this week with genre filters" width="100%"/></td>
  </tr>
</table>

The **Opening This Week** section provides a filterable movie grid with genre tabs (All, Romance, Action, Thriller, Horror, Adventure) and card-based poster layouts showing runtime and category metadata.

---

### Coming Soon & Trending

<table>
  <tr>
    <td><img src="assets/4.png" alt="Coming soon section overview" width="100%"/></td>
    <td><img src="assets/5.png" alt="Coming soon movie detail view" width="100%"/></td>
  </tr>
  <tr>
    <td colspan="2"><img src="assets/6.png" alt="Trend card with add to calendar CTA" width="100%"/></td>
  </tr>
</table>

The **Coming Soon** carousel highlights upcoming releases with autoplay transitions, while trend cards expose language metadata and an **Add to Calendar** action for release reminders.

---

### Blog & Editorial Content

<table>
  <tr>
    <td><img src="assets/7.png" alt="Our blog section with article cards" width="100%"/></td>
  </tr>
</table>

The **Our Blog** section presents categorized editorial cards with featured imagery, author profiles, and publication dates — ideal for cinema news, reviews, and industry insights.

---

### Authentication & User Onboarding

<table>
  <tr>
    <td><img src="assets/8.png" alt="Create account modal" width="100%"/></td>
    <td><img src="assets/9.png" alt="Sign in modal" width="100%"/></td>
  </tr>
</table>

A glassmorphic overlay modal supports dual-mode **Sign In** and **Create Account** flows with form validation, toggle navigation, and backdrop-dismiss behavior.

---

## 🏗️ High-Level Architecture

The diagram below illustrates the end-to-end data flow across the client layer, content services, and optional REST API infrastructure.

```mermaid
flowchart TB
    subgraph Deployment["Deployment (Vercel / Static Host)"]
        Vercel["Vercel Edge CDN"]
    end

    subgraph Client["Client Layer (React 18 + Vite)"]
        UI["Interactive SPA UI"]
        Router["Anchor Navigation<br/>(Home · Schedule · Trend · Blog)"]
        Swiper["Swiper.js Carousels<br/>(Coverflow + Autoplay)"]
        AuthModal["Auth Modal<br/>(Sign In / Sign Up)"]
        Filter["Genre Filter Engine"]
    end

    subgraph DataLayer["Data Layer"]
        JSON["Local JSON<br/>(movieData · blogData · navListData)"]
        JSONServer["JSON Server REST API<br/>(Optional — localhost:3000)"]
    end

    subgraph Components["UI Component Tree"]
        Header["Header + Search + Nav"]
        Banner["Hero Banner + MovieSwiper"]
        Schedule["Schedule Grid + Cards"]
        Trend["Coming Soon Carousel"]
        Blogs["Blog Cards Grid"]
    end

    Vercel --> UI
    UI --> Router
    UI --> Swiper
    UI --> AuthModal
    UI --> Filter
    UI --> Components

    Banner --> JSON
    Schedule --> JSON
    Trend --> JSON
    Blogs --> JSON

    JSON -.->|"fetch() optional"| JSONServer

    style Client fill:#1a1a2e,stroke:#e94560,color:#fff
    style DataLayer fill:#16213e,stroke:#0f3460,color:#fff
    style Deployment fill:#0f0f0f,stroke:#333,color:#fff
```

---

## 📊 Low-Level Architecture

The sequence diagram below details the **Movie Browse-to-Bookmark** interaction flow — covering hero carousel selection, genre filtering, modal authentication, and content rendering.

```mermaid
sequenceDiagram
    actor User
    participant React as React Client
    participant Banner as Banner + MovieSwiper
    participant Schedule as Schedule Section
    participant Trend as Trend Carousel
    participant Modal as Auth Modal
    participant Data as movieData.json

    User->>React: Load Application
    React->>Data: Import movieData & blogData
    Data-->>React: Return catalog arrays
    React->>Banner: Render active hero movie
    React->>Schedule: Render filtered movie grid
    React->>Trend: Initialize Swiper autoplay

    User->>Banner: Click poster in coverflow carousel
    Banner->>Banner: Update active movie state
    Banner-->>User: Swap hero bg, metadata & CTAs

    User->>Schedule: Click genre filter (e.g. Action)
    Schedule->>Schedule: Filter movies by category
    Schedule-->>User: Re-render Card components

    User->>React: Click "Sign In" in Header
    React->>Modal: Open overlay modal
    User->>Modal: Toggle Sign In ↔ Sign Up
    Modal-->>User: Display form fields & submit CTA

    User->>Trend: View Coming Soon slide
    Trend-->>User: Show poster + Add to Calendar

    Note over User,Data: Optional JSON Server path
    React->>Data: fetch("localhost:3000/movieData")
    Data-->>React: REST JSON response
```

---

## ✨ Core Modules & Capabilities

### 1) Viewer Experience (User-End)

- **Dynamic Hero Engine:** Full-screen cinematic banners with active movie switching via 3D coverflow carousel, release metadata, and trailer play CTA.
- **Schedule Catalog:** Genre-filterable movie grid with responsive Bootstrap cards showing poster, runtime, and category.
- **Coming Soon Carousel:** Autoplay Swiper slider with breakpoint-aware slide counts for mobile through desktop.
- **Editorial Blog Hub:** Category-tagged article cards with author avatars and publication dates.
- **Global Search & Navigation:** Persistent header with anchor-based routing, search input, and mobile hamburger menu.

### 2) Authentication Layer

- **Dual-Mode Auth Modal:** Toggle between Sign In and Create Account with overlay backdrop dismiss.
- **Form UX:** Email/password fields with conditional full-name input on registration flow.

### 3) Architectural Excellence

- **Component-Driven Design:** Reusable Card, Button, Search, Modal, and Swiper wrapper units.
- **JSON-First Data Strategy:** Static JSON imports with commented fetch hooks ready for JSON Server REST migration.
- **Responsive Bootstrap Grid:** Mobile-first `container-fluid` layouts with breakpoint-specific Swiper configs.

---

## 🧳 Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite | High-performance SPA with fast HMR and optimized production builds. |
| **Styling** | Bootstrap 5, Custom CSS | Utility grid system with bespoke cinematic dark-theme styling. |
| **Carousels** | Swiper.js 11 | Coverflow hero carousel, autoplay trend slider, and touch gestures. |
| **Icons** | Ionicons | Navigation, search, auth, and play button iconography. |
| **Data** | JSON, JSON Server | Local movie/blog datasets with optional REST API simulation. |
| **Tooling** | ESLint, Vite Plugin React | Code quality enforcement and JSX Fast Refresh. |

---

## 📂 Project Structure

```
Movie-website/
├── assets/                          # Visual tour screenshots & design assets
├── public/                          # Static public assets
├── src/
│   ├── components/                  # Reusable UI units
│   │   ├── BlogCard.jsx             # Blog article card
│   │   ├── Button.jsx               # CTA button with icon
│   │   ├── Card.jsx                 # Movie schedule card
│   │   ├── Modal.jsx                # Generic modal wrapper
│   │   ├── MovieContent.jsx         # Hero movie info block
│   │   ├── MovieDate.jsx            # Release date display
│   │   ├── MovieSwiper.jsx          # Coverflow poster carousel
│   │   ├── NavListItem.jsx          # Navigation link item
│   │   ├── PlayBtn.jsx              # Watch trailer button
│   │   ├── Search.jsx               # Header search input
│   │   ├── TrendCard.jsx            # Coming soon card
│   │   └── signInUpModal.jsx        # Auth modal (Sign In / Sign Up)
│   ├── data/
│   │   ├── blogData.json            # Blog articles dataset
│   │   ├── movieData.json           # Movie catalog dataset
│   │   └── navListData.js           # Navigation menu config
│   ├── pages/
│   │   ├── Banner.jsx               # Hero banner section
│   │   ├── Blogs.jsx                # Blog grid section
│   │   ├── Header.jsx               # Top navigation bar
│   │   ├── Main.jsx                 # Schedule + Trend wrapper
│   │   ├── Schedule.jsx             # Opening this week grid
│   │   └── Trend.jsx                # Coming soon carousel
│   ├── App.jsx                      # Root application shell
│   └── main.jsx                     # Vite entry point
├── index.html
├── vite.config.js
└── package.json
```

---

## 📌 Experience Highlights

- **Cinematic UI/UX:** Dark-theme premium design with orange accent CTAs and full-bleed hero imagery.
- **Interactive Carousels:** Swiper coverflow with click-to-switch active movie and autoplay trend slides.
- **Smart Genre Filtering:** Client-side category filtering with active tab state management.
- **Modular Component Architecture:** Clean separation of pages, components, and data layers.
- **API-Ready Data Layer:** JSON imports with pre-wired fetch stubs for JSON Server REST endpoints.

---

## 🖥️ Screens Overview

| Screen | Description |
| :--- | :--- |
| **Home & Hero** | Full-screen banner, movie metadata, Book/My List CTAs, coverflow poster carousel. |
| **Schedule** | Genre-filterable "Opening This Week" grid with movie cards. |
| **Coming Soon** | Autoplay Swiper carousel with release posters and calendar CTA. |
| **Blog** | Editorial article cards with categories, authors, and dates. |
| **Authentication** | Sign In / Create Account modal with form toggle. |

---

## 📝 Feature Summary

- **Dynamic Hero Switching:** Click any coverflow poster to instantly update the hero banner, metadata, and background image.
- **Responsive Breakpoints:** Swiper configs adapt from 1 slide on mobile to 6 on desktop.
- **Mobile Navigation:** Hamburger menu toggle with animated icon swap for small screens.
- **Glassmorphic Auth Modal:** Backdrop-blur overlay with click-outside dismiss and Sign In/Sign Up toggle.

---

## 🔒 Notes & Security

- **Static Data Safety:** All movie and blog content served from local JSON — no external API keys required for demo mode.
- **Auth Modal (UI Layer):** Authentication forms are frontend-ready; backend integration can be added via Firebase, JWT, or custom API.
- **JSON Server Ready:** Commented fetch hooks in Banner, Schedule, and Trend allow quick REST API migration.

---

## 📜 License & Rights
This repository and its contents are proprietary and intended for demonstration purposes only. Redistribution, copying, or using this codebase without explicit permission is not allowed.

All rights reserved. Developed by Muhammad Bilal (Full-Stack Software Architect).

---

<p align="center"><strong>Cinema — From Screen to Soul, Seamlessly Streamed.</strong></p>
