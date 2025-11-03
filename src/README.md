# Redstor FE Challenger 

This project is a complete solution to Redstor’s Front-End Engineering Challenge.
It demonstrates real-world Angular architecture, strong state management (NgRx),
Caching, translation support, responsive layouts, and professional testing.

## ✅ Challenge Objectives Completed

| Requirement / GitHub Issue            | Status   | Solution 
|----------------------------------------------------------------------------------------------
| Add translations (#6)                 | Complete | Implemented Transloco + language switcher 
| Create component library (optional #5)| Complete | Shared UI system in `shared/` folder 
| Resolve ToDo comments (#3)            | Complete | Cleaned service, selectors, routes, async handling 
| Pagination (#2)                       | Complete | NgRx persisted paging + router params 
| Unit tests (#1)                       | Complete | Component + selectors + effects tested 
| UX improvements                       | Complete | Scroll restore, state-driven breadcrumbs 
| Error handling                        | Complete | Failed fetch → user-friendly feedback UI 
| Mobile responsiveness                 | Complete | Manual testing on physical Android device 

✅ All high-priority tasks delivered  
✅ Optional tasks prepared for future scaling

##  Architecture Overview

src/app/
├── components/
│   ├── home/
│   ├── collection/
│   └── photo/
├── shared/
│   ├── media-card/
│   ├── header/
│   └── breadcrumbs/
├── store/
│   └── collections/
│       ├── actions.ts
│       ├── reducer.ts
│       ├── selectors.ts
│       ├── effects.ts
│       ├── facade.ts
│       └── __tests__/
├── services/
│   ├── unsplash.service.ts (remote)
│   └── unsplash.mock.ts (mock data)
└── environments/
````

### Key Design Decisions 

## Facade Pattern → Components stay clean & dumb
## Router state synchronized with NgRx for pagination restoring
## TTL caching prevents repeat network requests
## Breadcrumbs auto-generate from navigation context
## Fully typed contracts for Unsplash models

---

## API Modes

The app supports both Live and Mock data sources.

| Mode                 | Usage                       | How to Enable                                      |
| -------------------- | --------------------------- | -------------------------------------------------- |
| ✅ Mock API          | default for local + testing | `environment.ts → mockApi: true`                   |
| 🔐 Real Unsplash API | auth-based networking       | Add API key to environments + set `mockApi: false` |

Mock mode simulates full Unsplash behavior → pagination, TTL caching, variability 

## Responsiveness & Mobile Support

# Verified physically on Android Mobile
# Header + breadcrumbs dynamically resize via CSS vars
# Safe area spacing handled
# No horizontal scrolling issues

To run on a phone:

```
ng serve --host 0.0.0.0 --port 4200
```

Phone browser:

```
http://YOUR_LOCAL_IP:4200
```

---

## Testing

# Selector tests → validate transformations
# Effects tests → success/error action flows
# Component tests → render + NgRx + router mocks
# No state mutation issues (strict mode passed)

Run tests:

```
ng test
```

Planned (if extended):

* Cypress E2E
* Code coverage enforcement
* CI Test workflow

---

##Usage

npm install
ng serve
```

App auto reloads on change 

---

## Navigation Experience Enhancements

# Breadcrumbs update based on user flow
# Return to previous page & scroll position
# “Deep Linking” works → shareable URLs
# State persists on back navigation


## What Was Improved Beyond the Spec

| Upgrade                    | Value                              |
| -------------------------- | ---------------------------------- |
| State-driven pagination    | Retains browsing position          |
| Smart caching layer        | Faster UX + API quota savings      |
| i18n pipeline              | London-ready scale                 |
| Accessibility focus styles | Keyboard & screen reader inclusive |
| Mobile-first breakpoints   | Usable on all devices              |
| Error UI                   | Robust user experience             |

---

## Future Improvements 

| Feature                           | Benefit                             |
| --------------------------------- | ----------------------------------- |
| Lazy module NgRx slices           | Performance boosts                  |
| Virtual scrolling                 | Handles large API datasets          |
| Skeleton loaders                  | Smooth load experience              |
| Full accessibility test suite     | WCAG AAA compliance                 |
| Nx conversion                     | Better module boundaries for growth |
| Cloud deployment (Vercel/Netlify) | Public demo for interview           |

---

## Final Wrap-Up

This solution reflects:

✔ Best practice Angular structure
✔ Professional UX thinking
✔ Strong problem-solving under constraints
✔ Ability to translate requirements into quality delivery
✔ Thoughtful state management and caching
✔ Confidence in testing and maintainability


## Developer

**Tendani Rapea**
Frontend Engineer — Angular • React • NgRx • TypeScript

> Thank you for reviewing my challenge — I’d love to discuss more in person!
