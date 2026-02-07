# Sonic Architect - Cyrius B

A dark-mode, industrial-themed website for DJ and producer Cyrius B, featuring integrated audio playback, visualizations, and turntablism-inspired interactions.

## Features

- **Dark Mode Industrial Design**: Deep charcoal (#121212) with electric blue and neon amber accents
- **Integrated Audio Player**: Sticky footer player with real-time visualizer
- **One-Page Scroll**: Smooth navigation between Hero, Sound, and Gallery sections
- **Interactive Elements**: Vinyl scratch effects and turntablism animations
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## Project Structure

```
cyriusb/
├── index.html              # Main HTML file
├── styles/
│   └── main.css           # Complete styling with dark theme
├── scripts/
│   ├── audio-player.js     # Audio playback functionality
│   ├── visualizer.js       # Real-time audio visualizer
│   └── main.js            # Main interactions and effects
└── assets/
    ├── audio/             # Audio files (.mp3/.wav)
    └── images/            # Images and album artwork
```

## Audio Assets Required

Place these files in `/assets/audio/`:

- `exodus-revisited.mp3` - House/HipHop track
- `urban-landscape.mp3` - House/HipHop track  
- `nebula-drift.mp3` - Ambient track
- `static-dreams.mp3` - Ambient track
- `needle-drops.mp3` - Turntablism/TripHop track
- `vinyl-ritual.mp3` - Turntablism/TripHop track

## Image Assets Required

Place these files in `/assets/images/`:

- `cyrius-hero.jpg` - Hero image (Instagram-style low-light studio shot)
- `exodus-cover.jpg` - Album artwork for "Exodus Revisited"
- `nebula-cover.jpg` - Album artwork for "Nebula Drift"  
- `vinyl-cover.jpg` - Album artwork for "Vinyl Ritual"

## Usage

1. Add audio and image assets to the respective folders
2. Open `index.html` in a web browser
3. Use the global player to control playback
4. Click on tracks or albums to play them
5. Use the vinyl toggle (💿) for scratch effects

## Keyboard Shortcuts

- `Space` - Play/Pause
- `↑/↓` - Navigate between sections
- `1-6` - Play specific tracks

## Browser Compatibility

- Chrome/Edge (full support)
- Firefox (full support)  
- Safari (basic support, some visualizer limitations)
- Mobile browsers (responsive design)

## Technical Details

- **Web Audio API**: For real-time audio visualization
- **CSS Grid/Flexbox**: For responsive layouts
- **Intersection Observer**: For scroll animations
- **Touch Events**: For mobile swipe gestures
- **CSS Custom Properties**: For theming

## License

© 2024 Cyrius B. All rights reserved.