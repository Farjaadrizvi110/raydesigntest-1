# RayDesign Technologies - Style Guide

## Brand Overview

RayDesign Technologies is a UK-based digital solutions company that empowers businesses through innovative technology. Our brand embodies professionalism, innovation, and human-centered design principles.

## Visual Identity

### Logo

The RayDesign Technologies logo consists of:
- **Primary Element**: Geometric "R" with modern design
- **Typography**: "RayDesign" in Montserrat Bold, "Technologies" in Lato Medium
- **Accent Elements**: Tech-inspired dots representing innovation
- **Gradient**: Primary to accent color gradient for modern appeal

#### Logo Usage
- **Header**: Medium size (h-10) with light variant
- **Footer**: Large size (h-12) with light variant
- **Minimum Clearance**: Equal to logo height on all sides
- **Dark Backgrounds**: Use light variant
- **Light Backgrounds**: Use light variant (default)

### Color Palette

#### Primary Colors
- **Primary Brand**: `#6F30D7` - Used for key brand elements, CTAs, and highlights
- **Primary Accent**: `#8B5CF6` - Used for gradients and secondary highlights

#### Neutral Colors
- **Background**: `#FFFFFF` (light mode), `#0A0A0A` (dark mode)
- **Foreground**: `#0A0A0A` (light mode), `#FAFAFA` (dark mode)
- **Muted Background**: `#F5F5F5` (light mode), `#262626` (dark mode)
- **Muted Foreground**: `#666666` (light mode), `#A3A3A3` (dark mode)
- **Border**: `#E5E5E5` (light mode), `#404040` (dark mode)

#### Semantic Colors
- **Success**: `#22C55E`
- **Warning**: `#F59E0B`
- **Error**: `#EF4444`
- **Info**: `#3B82F6`

### Typography

#### Font Families
- **Headings**: Montserrat (Google Fonts)
  - Weights: 500 (Medium), 600 (SemiBold), 700 (Bold)
- **Body Text**: Lato (Google Fonts)
  - Weights: 400 (Regular), 500 (Medium)

#### Typography Scale
- **H1**: `clamp(2.5rem, 5vw, 4rem)` - Font weight 700
- **H2**: `clamp(2rem, 4vw, 3rem)` - Font weight 600
- **H3**: `clamp(1.5rem, 3vw, 2rem)` - Font weight 600
- **H4**: `clamp(1.25rem, 2.5vw, 1.5rem)` - Font weight 500
- **Body**: `1rem` (16px minimum) - Font weight 400
- **Large Text**: `1.125rem` - Font weight 400
- **Small Text**: `0.875rem` - Font weight 400

#### Typography Guidelines
- **Line Height**: 1.6 for body text, 1.2 for headings
- **Letter Spacing**: -0.025em for headings
- **Minimum Font Size**: 16px for body text (accessibility)
- **Font Smoothing**: Antialiased on all text

## Design Principles

### Minimalist Aesthetic
- **White Space**: Generous use of white space for breathing room
- **Clean Lines**: Simple, geometric shapes and clean borders
- **Focused Content**: Clear hierarchy with minimal distractions
- **Purposeful Elements**: Every element serves a specific function

### Spacing System
- **Section Padding**: `py-32 sm:py-40` for major sections
- **Content Spacing**: `mt-8` to `mt-32` for vertical rhythm
- **Grid Gaps**: `gap-8` to `gap-12` for consistent spacing
- **Container Max Width**: `max-w-7xl` with responsive padding

### Interactive Elements

#### Buttons
- **Primary**: Primary color background, white text
- **Secondary**: Outline style with primary color border
- **Sizes**: Small, Medium, Large with consistent padding
- **Hover Effects**: `translateY(-1px)` with smooth transitions

#### Cards
- **Background**: `bg-background/80` with backdrop blur
- **Borders**: Minimal or no borders for clean look
- **Hover Effects**: `translateY(-4px)` with enhanced shadow
- **Transition**: `all 0.3s ease` for smooth animations

#### Links
- **Color**: Muted foreground with primary on hover
- **Hover**: Color change with `translateY(-1px)` effect
- **Transition**: `all 0.2s ease`

## Animation Guidelines

### Micro-Interactions
- **Duration**: 0.2s for quick interactions, 0.3s for cards
- **Easing**: `ease` for natural movement
- **Transform**: Subtle `translateY` effects for depth

### Page Animations
- **Fade In**: `fadeIn 0.6s ease-out` for content sections
- **Slide In**: `slideInLeft/Right 0.6s ease-out` for staggered content
- **Stagger Delay**: `0.1s` increments for sequential animations

### Loading States
- **Skeleton**: Subtle shimmer effects
- **Spinners**: Primary color with smooth rotation
- **Progress**: Linear progress with primary color

## Component Guidelines

### Navigation
- **Sticky Header**: `sticky top-0` with backdrop blur
- **Logo Placement**: Left-aligned with proper spacing
- **Menu Items**: Clean typography with hover states
- **Mobile Menu**: Slide-in overlay with backdrop

### Footer
- **Background**: Muted background for separation
- **Logo**: Larger size for brand presence
- **Links**: Organized in logical groups
- **Contact Info**: Clear and accessible

### Forms
- **Input Fields**: Clean borders with focus states
- **Labels**: Clear and descriptive
- **Validation**: Inline feedback with semantic colors
- **Buttons**: Primary style for submission

### Cards
- **Service Cards**: Icon, title, description format
- **Testimonial Cards**: Quote, author, company format
- **Portfolio Cards**: Image, title, description, links

## Accessibility Standards

### WCAG AA Compliance
- **Color Contrast**: Minimum 4.5:1 for normal text
- **Focus Indicators**: Visible focus rings on interactive elements
- **Alt Text**: Descriptive alt text for all images
- **Keyboard Navigation**: Full keyboard accessibility

### Responsive Design
- **Mobile First**: Design for mobile, enhance for desktop
- **Breakpoints**: Standard Tailwind breakpoints
- **Touch Targets**: Minimum 44px for touch interfaces
- **Readable Text**: Scalable fonts that remain legible

## Implementation Notes

### CSS Variables
All colors are defined as CSS variables for easy theming:
```css
:root {
  --primary: #6F30D7;
  --primary-accent: #8B5CF6;
  --background: #FFFFFF;
  --foreground: #0A0A0A;
  /* ... additional variables */
}
```

### Utility Classes
Custom utility classes for common patterns:
- `.gradient-text` - Primary gradient text effect
- `.card-hover` - Standard card hover animation
- `.animate-fade-in` - Fade in animation
- `.animate-slide-in-left/right` - Slide animations

### Component Structure
- Consistent prop interfaces across components
- TypeScript for type safety
- Responsive design built-in
- Accessibility features included

## Brand Voice & Messaging

### Tone
- **Professional**: Authoritative yet approachable
- **Innovative**: Forward-thinking and tech-savvy
- **Human-Centered**: Empathetic and understanding
- **Confident**: Assured in capabilities and results

### Key Messages
- "Empowering businesses through innovative digital solutions"
- "Human-centered design with empathy at the core"
- "Transforming challenges into opportunities"
- "Your trusted partner for digital growth"

### UK Market Focus
- Emphasis on UK businesses and SMEs
- Local understanding and expertise
- British spelling and terminology
- UK-specific contact information and testimonials

---

*This style guide is a living document that should be updated as the brand evolves. All team members should reference this guide when creating new designs or content.*