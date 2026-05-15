# NBL Mini-Game - Developer Documentation

## Overview

The NBL (Neutral Buoyancy Laboratory) Mini-Game is a polished 2D interactive training simulator that teaches players about buoyancy control in NASA's underwater astronaut training facility. Players adjust weights, maintain balance, and complete tasks while managing neutral buoyancy.

## Component Location

**File:** `/components/NBLMiniGame.tsx`

## Game Metadata

```json
{
  "weights": {"w0":0,"w1":1,"w2":2,"w3":3,"w4":4,"w5":5,"w6":6,"w7":7,"w8":8,"w9":9,"w10":10},
  "neutral_range": [4,6],
  "astronaut_variants": ["position_top","position_mid","position_bottom"],
  "task_states": ["tool_idle","tool_dragging","tool_attached"],
  "success_condition": "weight in [4..6] AND task == tool_attached",
  "animations": {"smart_animate_ms":350,"confetti_ms":900}
}
```

## Game Mechanics

### Weight System
- **Range:** 0-10 weights
- **Neutral Zone:** 4-6 (green zone)
- **Controls:** Plus/Minus buttons
- **Effect:** Determines astronaut vertical position

### Weight-to-Position Mapping

| Weight Range | Astronaut Position | Description |
|-------------|-------------------|-------------|
| 0-2 | Top | Rising to surface |
| 3-6 | Mid | Neutral buoyancy zone |
| 7-10 | Bottom | Sinking to pool floor |

### Tilt Controls
- **Left Tilt:** Temporarily rotates astronaut -12° for 250ms
- **Right Tilt:** Temporarily rotates astronaut +12° for 250ms
- **Auto-reset:** Returns to idle (0°) after release

### Task Mechanics
1. **Tool States:**
   - `idle`: Tool available to drag
   - `dragging`: Tool being moved by player
   - `attached`: Tool successfully placed in target zone

2. **Drag & Drop:**
   - Player drags the tool (🔧) to the highlighted target zone
   - Target zone highlights yellow during drag
   - Tool "snaps" to target if dropped in valid zone

### Success Conditions
**Mission Complete when:**
- Weight is in neutral range (4-6) AND
- Tool is attached to target zone

**Timing:**
- Faster completion = Higher score
- Base score: 1000 points
- Penalty: -10 points per second

### Failure Conditions
- Task attached but weight stays outside 4-6 range for 2+ seconds
- Player is shown hint: "Adjust ballast to neutral range and retry"

## Game States

### 1. Lobby (`lobby`)
- Mission briefing screen
- Shows 4 objectives with numbered badges
- "Start Training" CTA button
- Features animated floating astronaut image

### 2. Playing (`playing`)
- Main game interface
- Real-time weight control
- Buoyancy meter visualization
- Drag-and-drop task area
- Timer and status badges

### 3. Success (`success`)
- Confetti celebration (50 particles)
- Final score display
- Completion time
- Achievement badge
- "Train Again" and "Exit" options

### 4. Failure (`failure`)
- Informative error message
- Training tips list
- "Try Again" and "Exit" options

## UI Components

### HUD (Top Bar)
- Exit button (top-left)
- Timer badge (top-right)
- Buoyancy status badge (green/red)
- Dismissible instructions overlay

### Weight Control Panel (Bottom-Left)
- Plus/Minus buttons (touch-friendly 44×44px minimum)
- Current weight display
- Visual weight indicator (11 blocks)
- Green zone highlighting (positions 4-6)

### Buoyancy Meter (Bottom-Center)
- Vertical gradient bar
- Green neutral zone indicator
- White position marker with animation
- Rise/Neutral/Sink labels

### Control Panel (Bottom-Right)
- Tilt Left/Right buttons
- Drag Tool interface
- Complete Mission button (appears when ready)
- Reset button

## Animations

### Astronaut Animations
- **Position transitions:** 450ms cubic-bezier(0.22, 1, 0.36, 1)
- **Rotation:** 350ms cubic-bezier(0.22, 1, 0.36, 1)
- **Idle bob:** 3s loop, y: ±8px

### Environment
- **Floating bubbles:** 12 bubbles, 8-12s rise time, random sizes
- **Pool gradient:** Deep indigo to soft purple
- **Confetti:** 50 particles, 2s fall time, random rotations

### Transitions
- **Smart Animate:** 350ms for state changes
- **Confetti burst:** 900ms with ease-out
- **Button hover:** 120ms scale to 1.04
- **Drag snap:** 260ms

## Accessibility Features

### Touch Targets
- All interactive elements ≥ 44×44px
- Large, clear buttons with good contrast
- Touch-friendly drag handles

### Visual Feedback
- Color-coded status (green = good, red = warning)
- Clear iconography (🔧 tool, trophy, alerts)
- Real-time buoyancy visualization
- Weight zone highlighting

### Instructions
- Contextual help overlay
- Dismissible after reading
- Updates based on current task state
- Clear success/failure messaging

## Events & Integration

### Props Interface
```typescript
interface NBLMiniGameProps {
  onBack: () => void;
  onComplete?: (score: number) => void;
}
```

### Events to Listen For
1. **weightChanged(weight: number)**
   - Fired when player adjusts weight
   - Use for analytics or external state tracking

2. **taskAttached()**
   - Fired when tool successfully placed
   - Indicates player ready to complete

3. **success(score: number)**
   - Fires via `onComplete` callback
   - Returns final score (0-1000)

## Responsive Design

### Breakpoints
- **Desktop:** 1440×900 (primary development target)
- **Tablet:** 1024×768
- **Mobile:** 375×800

### Layout Adaptations
- Grid switches from 3 columns to 1 column on mobile
- Astronaut size scales proportionally
- Touch targets enlarge on smaller screens
- Pool maintains aspect ratio

## Performance Optimization

### Best Practices
- Only 12 bubble particles (not hundreds)
- SVG icons for scalability
- Single astronaut PNG image
- Smooth 60fps animations via Motion
- Debounced drag calculations

### Reduced Motion
- Consider adding `prefers-reduced-motion` media query support
- Static transitions for accessibility
- Optional confetti disable

## Assets Used

### Images
- **Astronaut:** `figma:asset/37841af05186188542c47d3aa516c2f1199412b7.png`
  - Transparent PNG
  - Used for all position/tilt states
  - Size: 192×192px (w-48 h-48)

### Icons (Lucide React)
- ArrowLeft, Plus, Minus, RotateCcw
- ChevronLeft, ChevronRight
- Trophy, AlertCircle, CheckCircle2, Info

## Color Palette

### Pool Environment
- Background: `from-indigo-950 via-blue-900 to-purple-950`
- Pool water: `from-blue-800/40 to-indigo-900/60`
- Border: `border-blue-600/30`

### UI Elements
- Neutral zone: `bg-green-500`
- Warning: `bg-red-500`
- Tool highlight: `bg-yellow-400`
- Weight blocks: `from-gray-300 to-gray-500`

### Status Colors
- Success: `from-green-500 to-emerald-500`
- Failure: `from-red-500 to-orange-500`
- Neutral: `from-blue-600 to-purple-600`

## Testing Scenarios

### Test Case 1: Quick Success
1. Start game
2. Adjust weight to 5
3. Drag tool to target
4. Click "Complete Mission"
5. Expected: Success screen, high score

### Test Case 2: Out of Range Failure
1. Start game
2. Adjust weight to 8
3. Drag tool to target
4. Wait 2+ seconds
5. Expected: Failure screen with hint

### Test Case 3: Reset Functionality
1. During gameplay
2. Click Reset button
3. Expected: Weight returns to 5, tool resets, timer continues

### Test Case 4: Drag Cancellation
1. Start dragging tool
2. Release outside target zone
3. Expected: Tool returns to control panel

## Future Enhancements

### Potential Features
- [ ] Multiple difficulty levels
- [ ] Leaderboard integration
- [ ] Multiple tool types
- [ ] Combo challenges
- [ ] Achievement badges
- [ ] Tutorial mode with guided steps
- [ ] Sound effects
- [ ] Haptic feedback on mobile

### Analytics Suggestions
- Track average completion time
- Monitor most common failure weight
- Count resets per session
- Measure tilt button usage

## Integration with Main App

### Navigation
Access via: `HomePage → NBL Buoyancy Challenge → Play Game`

### Screen Flow
```
login → home → nbl-mini-game
              ↓
            (gameplay)
              ↓
      success/failure → home
```

### Score Integration
```typescript
onComplete={(score) => {
  addScore(score);
  addAchievement('NBL Mini-Game Master');
}}
```

## Support & Credits

**Component Author:** Team NEBULA  
**NASA Challenge:** Space Apps Challenge 2025  
**Mission:** ISS 25th Anniversary Education Tool  
**Astronaut Asset:** Provided by team  
**Framework:** React + Motion (Framer Motion) + Tailwind CSS

---

## Quick Start for Developers

```typescript
import { NBLMiniGame } from './components/NBLMiniGame';

function App() {
  return (
    <NBLMiniGame 
      onBack={() => console.log('Return to menu')}
      onComplete={(score) => console.log('Score:', score)}
    />
  );
}
```

That's it! The component is fully self-contained and ready to use.