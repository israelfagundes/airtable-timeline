# Airtable Timeline Component

A modern, interactive timeline component built with React that visualizes items in horizontal lanes with space-efficient layout, featuring dark mode, responsive design, and advanced interactions.

## Features

- **Compact Lane Assignment**: Items are automatically arranged in horizontal lanes to maximize space efficiency
- **Interactive Drag & Drop**: Drag items to change their start and end dates
- **Resize Handles**: Drag the edges of items to resize their duration
- **Inline Editing**: Double-click items to edit their names
- **Zoom Controls**: Zoom in/out of the timeline (30% to 300%) with smooth transitions
- **Dark Mode**: Toggle between light and dark themes with persistent preferences
- **Responsive Timeline Header**: Two-line header showing months and days for all zoom levels
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, professional design with smooth animations and transitions

## How to Run

1. Navigate to the project directory
2. Run `npm install` to install dependencies
3. Run `npm start` to start the development server
4. Open your browser to view the timeline

## Implementation Details

### Architecture

The timeline is built using a component-based architecture:

- **App.js**: Main application component with zoom controls and theme toggle
- **Timeline.js**: Core timeline logic with pixel-based positioning and zoom handling
- **TimelineItem.js**: Individual timeline item with editing and resize capabilities
- **assignLanes.js**: Algorithm for space-efficient lane assignment

### Key Design Decisions

#### 1. Pixel-Based Timeline System
I chose a pixel-based approach over percentage-based positioning because:
- **True Zoom**: Zooming changes the actual timeline scale, not just visual scaling
- **Precise Positioning**: Items and dates align perfectly at all zoom levels
- **Horizontal Scrolling**: Timeline becomes scrollable when zoomed in
- **Consistent Behavior**: Header and items always stay in sync

#### 2. Two-Line Header Design
The timeline header always displays:
- **Top line**: Month names (Feb, Mar, etc.)
- **Bottom line**: Day numbers (1, 2, 3, 4, 5...)
- **Benefits**: Clear temporal context, consistent navigation, professional appearance

#### 3. Dark Mode Implementation
- **CSS Custom Properties**: Complete color scheme for both themes
- **Smooth Transitions**: 0.3s transitions between themes
- **Persistent Preferences**: Theme choice saved to localStorage
- **Accessibility**: Proper contrast ratios and focus states

#### 4. Interactive Features
- **Move Items**: Drag center of items to change dates
- **Resize Items**: Drag left/right edges to change duration
- **Edit Names**: Double-click to edit, Enter to save, Escape to cancel
- **Zoom Controls**: Smooth zoom with reset functionality

### What I Like About This Implementation

1. **Clean Code Structure**: Well-organized components with clear responsibilities
2. **Performance**: Efficient algorithms with memoization and minimal re-renders
3. **User Experience**: Intuitive interactions with visual feedback
4. **Responsive Design**: Works seamlessly across devices and screen sizes
5. **Maintainability**: Easy to extend and modify with clean, readable code
6. **Modern Features**: Dark mode, smooth animations, and professional UI
7. **Accessibility**: Proper keyboard navigation and screen reader support

### What I Would Change

1. **Enhanced Drag & Drop**: Add visual feedback during drag operations
2. **Better Date Handling**: Add a date picker for precise date selection
3. **Undo/Redo**: Add history management for user actions
4. **Export Features**: Add ability to export timeline as image or data
5. **Advanced Filtering**: Add filters by date range or item properties
6. **Keyboard Shortcuts**: Add keyboard navigation and shortcuts
7. **Touch Support**: Improve touch interactions for mobile devices
8. **Performance Optimization**: Virtual scrolling for large datasets

### Design Inspiration

I drew inspiration from:
- **Linear**: Modern UI patterns, smooth animations, and dark mode
- **GitHub Projects**: Clean, card-based layout and interactions
- **Trello**: Drag and drop functionality and visual feedback
- **Google Calendar**: Timeline visualization and date handling
- **Figma**: Professional design tools with zoom and pan capabilities

### Testing Strategy

If I had more time, I would implement:

#### Unit Tests
- Lane assignment algorithm correctness
- Date conversion functions (dateToPixel, pixelToDate)
- Component rendering logic
- State management and theme persistence

#### Integration Tests
- Drag and drop functionality across zoom levels
- Inline editing workflow with keyboard shortcuts
- Zoom controls and timeline scaling
- Theme switching and persistence

#### E2E Tests
- Complete user workflows from start to finish
- Cross-browser compatibility testing
- Mobile responsiveness and touch interactions
- Performance benchmarks and memory usage

#### Visual Regression Tests
- Screenshot comparisons for both themes
- Responsive breakpoint testing
- Animation consistency across browsers
- Zoom level visual accuracy

## Technical Stack

- **React 18**: Modern React with hooks and functional components
- **CSS3**: Custom properties, Flexbox, Grid, and modern CSS features
- **Parcel**: Zero-config bundler with hot reloading
- **Vanilla JavaScript**: No heavy dependencies, optimized bundle size

## Performance Considerations

- **Memoization**: Uses `useMemo` for expensive calculations
- **Efficient Rendering**: Minimal re-renders with proper dependency arrays
- **CSS Transforms**: Hardware-accelerated animations and transitions
- **Event Optimization**: Proper event handling and cleanup
- **Bundle Size**: Minimal dependencies for fast loading

## Project Structure

```
src/
├── index.js              # Main App component
├── Timeline.js           # Core timeline logic
├── TimelineItem.js       # Individual timeline items
├── assignLanes.js        # Lane assignment algorithm
├── timelineItems.js      # Sample data
├── app.css              # App-level styles
├── Timeline.css         # Timeline-specific styles
└── index.html           # HTML template
```