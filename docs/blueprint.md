# **App Name**: Uncloud Parallax

## Core Features:

- WebP Sequence Playback: Smoothly play back WebP image sequences tied to scroll position, forward and reverse, for a cinematic parallax effect.  Supports multiple sequences for different drink variants.
- Drink Variant Switching: Dynamically switch between drink variants (name, subtitle, description, theme color, WebP sequence) using PREV/NEXT controls.  Includes loading indicators for sequence loading.
- Customizable Content: Allow users to change drink name, description, theme color, and WebP background parallax image sequences.
- Hero Section Customization: Enable user adjustment of overlay text (drink name, subtitle, description) on top of the parallax background. Also allows configuring call-to-action buttons with configurable urls/links.
- Loading Experience Management: Manage loading experience with full-screen loading overlay with logo, loading bar and percentage indicator. This is a tool to assist the user. Ensures hero is only revealed after full sequence preload to avoid flicker, small indicator when variants switch.

## Style Guidelines:

- Background color: Near-black or off-white (#121212 or #F8F8F8) based on dark/light mode setting.  Can be set in the CMS as part of global config, dark mode will be default
- Primary color: Accent colors, which change for each flavor variant (Cherry, Blueberry, Lemon, as given in user prompt), for CTAs and highlights, contrasting against the background.
- Text color: White/gray (#FFFFFF/#A0A0A0) in dark mode and dark color in light mode for optimal readability.
- Font pairing: 'Space Grotesk' (sans-serif) for headlines, and 'Inter' (sans-serif) for body text, providing a balance of modern tech and readability.
- Full-screen hero section with WebP sequence background, overlay text block on the left, and variant navigation on the right.
- Sticky top navigation bar with brand logo/name on the left and smooth-scrolling links on the right.
- Smooth parallax scrolling effect with WebP sequence playback tied to scroll position.