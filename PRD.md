# Planning Guide

Create a modern, sophisticated TV program guide for TF1 that enables users to discover and filter television content through an intuitive, visually-rich interface.

**Experience Qualities**:
1. **Refined** - The interface should feel polished and premium, befitting a major television network's digital presence
2. **Responsive** - Interactions should feel immediate and fluid, with smooth transitions and instant feedback
3. **Discoverable** - Content should be easy to browse and filter, with clear visual hierarchy guiding users to their desired programs

**Complexity Level**: Light Application (multiple features with basic state)
This is a content discovery tool with filtering, search, and detail views, requiring coordinated state management but not complex multi-view navigation.

## Essential Features

### Program List Display
- **Functionality**: Display a grid of TV program cards with thumbnail, title, channel, time, category, and description preview
- **Purpose**: Core content presentation that allows users to scan available programs at a glance
- **Trigger**: Page load, filter changes, date selection
- **Progression**: User lands on page → Programs load with current day → Grid displays with lazy-loaded images → User scrolls to see more
- **Success criteria**: Programs render within 2 seconds, images load progressively, responsive grid adapts to viewport

### Category and Time Filter System
- **Functionality**: Multi-filter interface allowing users to filter by category (News, Movies, Series, Sports, etc.) and time slot (Morning, Afternoon, Prime Time, Late Night)
- **Purpose**: Helps users quickly narrow down programs to their interests and availability
- **Trigger**: User clicks filter dropdown or time slot button
- **Progression**: User selects filter → Programs instantly filter without reload → Filter count badges update → Clear indication of active filters
- **Success criteria**: Filtering happens in <300ms, filter combinations work together, filter state persists during session

### Search Functionality
- **Functionality**: Real-time search across program titles, descriptions, and cast members
- **Purpose**: Enables users to quickly find specific programs they're looking for
- **Trigger**: User types in search input (debounced at 300ms)
- **Progression**: User begins typing → Search icon animates → Results filter in real-time → "No results" state shows if empty → Clear button appears
- **Success criteria**: Search returns results within 500ms, works with filters, minimum 3 characters required

### Program Detail Modal
- **Functionality**: Expandable detail view showing full program information including synopsis, cast, duration, rating, and high-res imagery
- **Purpose**: Provides comprehensive information to help users decide if they want to watch
- **Trigger**: Click on any program card
- **Progression**: User clicks program → Modal slides in with animation → Full details display → User can close via X button, ESC key, or backdrop click
- **Success criteria**: Modal opens smoothly, all information displays correctly, accessible via keyboard, shareable URL generated

### Date Navigation
- **Functionality**: Date selector allowing users to browse programs for current day ±7 days
- **Purpose**: Enables users to plan ahead and check historical listings
- **Trigger**: User clicks date selector or arrow navigation
- **Progression**: User opens date picker → Sees current day highlighted → Selects new date → Programs reload for selected date → Date displays prominently
- **Success criteria**: Date changes update program list, current date is default, only valid date range selectable

## Edge Case Handling

- **No Results State**: When filters produce zero programs, display friendly message with suggestion to adjust filters and "Clear All" button
- **Failed Image Load**: Program cards show branded placeholder image when thumbnail fails to load
- **Network Errors**: Display retry button with error message if program data fails to load
- **Empty Time Slots**: Show "No programs scheduled" message for time slots with no content
- **Long Program Titles**: Truncate with ellipsis after 2 lines in card view, show full title in modal
- **Concurrent Filters**: When multiple filters result in no matches, intelligently suggest loosening specific filters

## Design Direction

The design should evoke the premium quality of French television broadcasting with a contemporary digital aesthetic. Think sophisticated Parisian design—elegant typography, refined color palette, generous whitespace, and purposeful motion. The interface should feel like a high-end magazine layout with clear visual hierarchy and attention to typographic detail.

## Color Selection

A sophisticated palette inspired by TF1's brand identity but elevated for modern digital experience:

- **Primary Color**: Deep Broadcast Blue (oklch(0.35 0.15 250)) - Conveys authority and trust, used for primary actions and key UI elements
- **Secondary Colors**: 
  - Champagne Neutral (oklch(0.95 0.01 85)) - Soft background that provides warmth without overwhelming
  - Slate Text (oklch(0.25 0.02 250)) - Deep, readable text color with subtle blue undertone
- **Accent Color**: Prime Time Red (oklch(0.55 0.22 25)) - Attention-grabbing for CTAs, live indicators, and featured content
- **Foreground/Background Pairings**:
  - Champagne Background (oklch(0.95 0.01 85)): Slate text (oklch(0.25 0.02 250)) - Ratio 11.2:1 ✓
  - Broadcast Blue (oklch(0.35 0.15 250)): White text (oklch(1 0 0)) - Ratio 7.8:1 ✓
  - Prime Time Red (oklch(0.55 0.22 25)): White text (oklch(1 0 0)) - Ratio 5.2:1 ✓
  - Card Background (oklch(1 0 0)): Slate text (oklch(0.25 0.02 250)) - Ratio 13.5:1 ✓

## Font Selection

Typography should balance editorial sophistication with digital readability, creating a premium magazine-like feel:

- **Typographic Hierarchy**:
  - H1 (Page Title): Playfair Display Bold/36px/tight letter spacing/-0.02em - Editorial elegance for main heading
  - H2 (Section Headers): Space Grotesk SemiBold/24px/normal/0.01em - Modern geometric contrast
  - H3 (Program Titles): Space Grotesk Medium/18px/normal - Clear hierarchy in cards
  - Body (Descriptions): Inter Regular/15px/1.6 line-height - Optimal readability
  - Small (Time/Meta): Inter Medium/13px/1.4 line-height/0.01em - Compact info display
  - Labels (Categories): Space Grotesk Medium/12px/uppercase/0.05em - Distinctive badges

## Animations

Animations should feel refined and purposeful, enhancing the premium feel without distracting from content:

- **Program Card Hover**: Subtle lift with shadow intensification (150ms ease-out)
- **Filter Application**: Smooth fade-out/fade-in of program grid (300ms ease-in-out)
- **Modal Entry**: Slide-up with backdrop fade (400ms spring physics)
- **Search Results**: Staggered fade-in of filtered cards (50ms delay per card, max 10 cards)
- **Category Badge**: Slight scale on hover (200ms ease-out)
- **Live Indicator**: Gentle pulse animation (2s infinite ease-in-out)
- **Image Loading**: Blur-up progressive load effect

## Component Selection

- **Components**: 
  - Card (program cards with custom hover states and image aspect ratios)
  - Dialog (program detail modal with custom animations)
  - Select (category filter with search and multi-select capability)
  - Button (filter chips, CTAs with Primary/Secondary/Ghost variants)
  - Input (search bar with prominent styling and clear button)
  - Badge (category indicators with color coding)
  - Separator (visual breaks between sections)
  - ScrollArea (smooth scrolling for program grid)
  - Calendar (date picker with TF1 styling)
  
- **Customizations**: 
  - Custom ProgramCard component with image overlay gradients and metadata positioning
  - FilterBar component with sticky positioning and backdrop blur
  - LiveIndicator component with pulsing red dot
  - TimeSlotSelector component with segmented control styling
  - EmptyState component for no-results scenarios
  
- **States**: 
  - Buttons: Distinct hover (brightness increase), active (slight scale), disabled (reduced opacity)
  - Program Cards: Default (subtle border), hover (lifted with enhanced shadow), selected (blue border accent)
  - Filters: Inactive (muted), active (primary color with count badge), hover (background tint)
  - Search Input: Default (border), focused (ring + border color change), populated (clear button visible)
  
- **Icon Selection**: 
  - MagnifyingGlass (search), Funnel (filters), Calendar (date picker), X (close/clear), Clock (time)
  - Play (live indicator), Star (ratings), Users (cast), Television (channel)
  
- **Spacing**: 
  - Card padding: p-4 (16px)
  - Grid gap: gap-6 (24px desktop), gap-4 (16px mobile)
  - Section spacing: space-y-8 (32px)
  - Filter bar: px-6 py-4 (24px horizontal, 16px vertical)
  - Modal padding: p-8 (32px desktop), p-6 (24px mobile)
  
- **Mobile**: 
  - Single column card grid on <640px
  - Sticky filter bar collapses to bottom sheet drawer on mobile
  - Search bar takes full width on mobile
  - Modal becomes full-screen on mobile with slide-up animation
  - Date selector switches to native mobile date picker
  - Reduced font sizes (H1: 28px, Body: 14px) for mobile
