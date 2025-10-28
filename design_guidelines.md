# Yahoo Fantasy Football Playoff Calculator - Design Guidelines

## Design Approach

**Selected Framework:** Material Design with sports analytics influence
**Rationale:** This is a data-intensive utility application requiring clear information hierarchy, efficient data visualization, and familiar interaction patterns. Drawing inspiration from ESPN Fantasy, Yahoo Sports, and FiveThirtyEight for their effective balance of statistics presentation and visual clarity.

**Key Design Principles:**
- Data clarity over decoration
- Scannable information hierarchy
- Confident statistical visualization
- Familiar sports platform patterns

---

## Typography System

**Primary Font:** Inter (via Google Fonts CDN)
**Secondary Font:** JetBrains Mono (for numerical data)

**Hierarchy:**
- Page Headers: text-4xl font-bold (36px)
- Section Headers: text-2xl font-semibold (24px)
- Team Names: text-lg font-medium (18px)
- Stats/Numbers: text-2xl font-bold using JetBrains Mono
- Body Text: text-base (16px)
- Labels/Metadata: text-sm font-medium (14px)
- Small Print: text-xs (12px)

---

## Layout System

**Spacing Units:** Tailwind units of 2, 4, 6, and 8 as primary rhythm (p-4, gap-6, mb-8, etc.)

**Container Strategy:**
- Max-width: max-w-7xl for main content
- Dashboard grid: 12-column responsive grid
- Section padding: py-8 on mobile, py-12 on desktop
- Card spacing: gap-6 between elements

**Responsive Breakpoints:**
- Mobile: Single column stack
- Tablet (md:): 2-column layout for team cards
- Desktop (lg:): 3-column dashboard + side panels

---

## Core Components

### Dashboard Layout
- **Hero Section (compact):** 30vh height featuring league name, current week display, last updated timestamp. Background uses a subtle pattern or abstract football field graphic (not photographic - think geometric field lines). Include quick stats bar showing total teams and weeks remaining.

- **Probability Rankings Panel:** Primary content area displaying all teams in rank order. Each team row includes: team logo/icon area, team name, current record, playoff probability percentage (large, bold), probability trend indicator (↑↓→), and sparkline showing probability changes over recent weeks.

- **Detailed Stats Grid:** Three-column layout (single column on mobile) showing:
  - Current Standings table (team, wins, losses, points for, points against)
  - Remaining Schedule matrix (all matchups, with win probability overlays)
  - Simulation Details card (number of simulations run, methodology note, confidence intervals)

- **Visual Probability Chart:** Horizontal bar chart or stacked visualization showing each team's playoff chances. Bars should be thick (h-8 to h-12), clearly labeled with percentages, and sorted by probability.

### Team Cards
- Rounded corners (rounded-lg)
- Padding: p-6
- Include: Team identifier, current standing badge, probability meter (circular or linear progress), key upcoming matchups (next 3 games), clinch/elimination scenarios
- Shadow: shadow-md on default, shadow-lg on hover
- Border: border with subtle divider

### Data Tables
- Sticky headers for scrollable tables
- Alternating row treatment for scannability
- Sortable columns with indicator icons
- Compact row height (py-3) for data density
- Monospace font for numerical columns
- Right-align numbers, left-align text

### Probability Visualizations
- Linear progress bars: h-3 with rounded-full ends
- Circular progress: 80px diameter for individual team displays
- Color-coded ranges (managed by components, not specified here)
- Always show exact percentage as text overlay

### Navigation
- Top navigation bar: h-16, sticky positioning
- Include: League selector dropdown, week navigator, refresh data button, settings gear icon
- Responsive: Collapse to hamburger menu on mobile

### Action Buttons
- Primary CTA (Connect League, Refresh Data): px-6 py-3, rounded-md, font-semibold
- Secondary actions: px-4 py-2, rounded
- Icon buttons: p-2, rounded-full for circular treatment
- Button groups: gap-2 spacing

### Status Indicators
- Success/Error toast notifications: Fixed top-right, w-96, p-4, rounded-lg, shadow-xl
- Loading states: Skeleton screens matching component dimensions
- Empty states: Centered content with icon (96px), heading, description, CTA

---

## Asset Guidelines

**Icons:** Heroicons (via CDN)
- Use: ChartBarIcon, TrophyIcon, CalendarIcon, RefreshIcon, CogIcon, ChevronUpIcon, ChevronDownIcon, UserGroupIcon

**Images Section:**
- **Hero Background:** Abstract, geometric interpretation of football field (NOT a photographic stadium image). Think subtle grid lines, yard markers as design elements. This should be understated and not compete with data.
- **Team Logos:** Placeholder circular containers (w-12 h-12) for team avatars/logos
- **Empty State Illustration:** When no league is connected, use a dashboard mockup illustration showing what the interface will look like with data
- **No large photographic hero image** - keep the hero compact and data-focused

---

## Component Library Details

**Forms (OAuth Connection Flow):**
- Input fields: h-12, px-4, rounded-md, border, focus:ring treatment
- Labels: text-sm font-medium, mb-2
- Connect button: Prominent, w-full on mobile, w-auto on desktop
- Validation messages: text-sm below inputs

**Modals/Overlays:**
- Settings modal: max-w-2xl, rounded-lg, p-8
- Simulation details overlay: Slide-in panel from right, w-96
- Backdrop: Dimmed overlay when active

**Responsive Cards:**
- Desktop: 3-column grid (grid-cols-3)
- Tablet: 2-column grid (grid-cols-2)
- Mobile: Single column stack
- Gap: gap-6 throughout

**Scrollable Containers:**
- Schedule matrix: Horizontal scroll on mobile, fixed on desktop
- Team list: Vertical scroll with max-h-screen constraint
- Sticky elements: Use sticky top-0 for headers and navigation

---

## Accessibility Considerations

- All interactive elements minimum 44px touch targets
- Form inputs include visible labels and placeholder text
- Data tables include scope attributes
- Icon-only buttons include aria-labels
- Skip navigation link for keyboard users
- Focus indicators visible on all interactive elements (ring-2 ring-offset-2)

---

## Animation Strategy

**Minimal, purposeful animations only:**
- Skeleton loading shimmer for data fetching states
- Smooth scroll behavior for navigation
- Probability bar fills: 1-second duration, ease-out timing
- NO page transitions, NO scroll-triggered effects, NO decorative animations

---

This design creates a professional, data-focused dashboard that prioritizes information clarity and efficient scanning. The layout balances density with breathing room, ensuring users can quickly understand playoff scenarios while accessing detailed breakdowns when needed.