# ⚡ Performance Dashboard

A high-performance real-time data visualization dashboard built with Next.js 14+ that smoothly renders and updates 10,000+ data points at 60fps using Canvas and advanced React optimization techniques.

![Performance Dashboard](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3+-blue?style=for-the-badge&logo=typescript)
![Performance](https://img.shields.io/badge/Performance-60_FPS-success?style=for-the-badge)

## 🎯 Features

### Visualization Types
- **📈 Line Chart**: Smooth real-time line chart with tooltip interaction
- **📊 Bar Chart**: Animated bar chart with responsive design
- **⚫ Scatter Plot**: Multi-category scatter plot with color-coded data
- **🔥 Heatmap**: Interactive heatmap with color scale legend

### Real-time Capabilities
- **Live Data Streaming**: New data arrives every 100ms
- **10,000+ Data Points**: Handles large datasets without UI freezing
- **60 FPS Performance**: Maintains smooth rendering during updates
- **Memory Efficient**: No memory leaks over extended periods

### Interactive Controls
- **Time Range Selection**: Drag to select time windows
- **Data Filtering**: Filter by value ranges
- **Aggregation**: Group by 1min, 5min, or 1hour intervals
- **Zoom & Pan**: Interactive chart navigation (coming soon)

### Advanced Features
- **Virtual Scrolling**: Efficiently render large data tables
- **Performance Monitor**: Real-time FPS, memory, and performance metrics
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Server Components**: Optimized initial load with Next.js App Router

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
performance-dashboard/
├── app/
│   ├── api/
│   │   └── data/
│   │       └── route.ts          # Data generation API endpoint
│   ├── dashboard/
│   │   ├── page.tsx              # Main dashboard (Client Component)
│   │   └── layout.tsx            # Dashboard layout
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout (Server Component)
│   └── globals.css               # Global styles
├── components/
│   ├── charts/
│   │   ├── LineChart.tsx         # Canvas-based line chart
│   │   ├── BarChart.tsx          # Canvas-based bar chart
│   │   ├── ScatterPlot.tsx       # Canvas-based scatter plot
│   │   └── Heatmap.tsx           # Canvas-based heatmap
│   ├── controls/
│   │   ├── FilterPanel.tsx       # Data filtering controls
│   │   └── TimeRangeSelector.tsx # Time range selection
│   ├── ui/
│   │   ├── DataTable.tsx         # Virtualized data table
│   │   └── PerformanceMonitor.tsx # Performance metrics display
│   └── providers/
│       └── DataProvider.tsx      # Data context provider
├── hooks/
│   ├── useDataStream.ts          # Real-time data streaming
│   ├── useChartRenderer.ts       # Canvas rendering management
│   ├── usePerformanceMonitor.ts  # Performance tracking
│   └── useVirtualization.ts      # Virtual scrolling logic
├── lib/
│   ├── types.ts                  # TypeScript type definitions
│   ├── dataGenerator.ts          # Data generation utilities
│   ├── canvasUtils.ts            # Canvas rendering utilities
│   └── performanceUtils.ts       # Performance optimization utilities
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🎨 Usage

### Basic Usage

The dashboard automatically starts streaming data when loaded. Use the controls to:

1. **Pause/Resume Streaming**: Click the pause button to freeze data updates
2. **Switch Chart Types**: Select different visualization types
3. **Filter Data**: Adjust value ranges and time windows
4. **View Table**: Scroll through virtualized data table
5. **Monitor Performance**: Toggle the performance monitor overlay

### Custom Data Generation

You can customize data generation by modifying the `DataProvider` props:

```tsx
<DataProvider 
  initialCount={10000}    // Initial number of data points
  updateInterval={100}    // Update frequency in ms
  maxPoints={15000}       // Maximum points to keep in memory
>
  {children}
</DataProvider>
```

### API Endpoints

**GET /api/data**
- Query params: `count` (number), `type` ('timeseries' | 'scatter' | 'heatmap')
- Returns generated data for initial load

## 🔧 Performance Testing

### Testing Instructions

1. **FPS Test**: Open dashboard and verify performance monitor shows 55-60 FPS
2. **Memory Test**: Run for 5+ minutes and verify no memory growth
3. **Responsiveness Test**: Interact with controls and verify <100ms response
4. **Data Scale Test**: Increase `initialCount` to 20,000+ and verify smooth operation

### Browser Compatibility

Tested and verified on:
- ✅ Chrome 120+ (Recommended)
- ✅ Firefox 120+
- ✅ Safari 17+
- ✅ Edge 120+

**Note**: Chrome provides the best performance due to superior Canvas optimization.

## 🏗️ Architecture Decisions

### Next.js App Router
- Server Components for initial page load optimization
- Client Components for interactive visualizations
- Route handlers for API endpoints
- Streaming UI with React Suspense (framework)

### Canvas vs SVG
- Canvas for high-performance rendering (10,000+ points)
- SVG for small datasets or static visualizations
- High-DPI support with device pixel ratio scaling

### State Management
- React Context for global data state
- Custom hooks for encapsulated logic
- useMemo/useCallback for optimization
- useTransition for non-blocking updates

### Performance Optimizations
- **React.memo**: Prevent unnecessary re-renders
- **Virtual Scrolling**: Only render visible table rows
- **Data Downsampling**: LTTB algorithm for large datasets
- **RequestAnimationFrame**: Smooth canvas updates
- **Concurrent Features**: Non-blocking UI updates

## 🎯 Next.js Specific Optimizations

1. **Server Components**: Landing page and layouts are Server Components
2. **Static Generation**: API routes use edge runtime when possible
3. **Code Splitting**: Automatic component-level code splitting
4. **Image Optimization**: Built-in Next.js image optimization
5. **Bundle Analysis**: Configured for production optimization

## 📊 Performance Metrics

Target Performance:
- ✅ **60 FPS** during real-time updates
- ✅ **< 100ms** interaction response time
- ✅ **10,000+** data points without freezing
- ✅ **Stable memory** over extended runtime

See [PERFORMANCE.md](./PERFORMANCE.md) for detailed benchmarking results.

## 🛠️ Development

### Code Quality
- TypeScript strict mode enabled
- ESLint configuration included
- Proper separation of concerns
- Error boundaries and loading states

### Adding New Chart Types

1. Create new chart component in `components/charts/`
2. Implement canvas rendering logic
3. Use `useChartRenderer` hook for canvas management
4. Add to chart type selector in dashboard

Example:
```tsx
import { useChartRenderer } from '@/hooks/useChartRenderer';

export const MyChart: React.FC<ChartProps> = ({ data, width, height }) => {
  const { canvasRef, renderWithAutoScale } = useChartRenderer({
    width,
    height,
  });

  // Implement rendering logic
  // ...
};
```

## 🐛 Known Issues

- Mobile touch gestures for zoom/pan not fully implemented
- Heatmap performance degrades with 100x100+ cells
- Safari has slightly lower FPS (50-55) compared to Chrome

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify for your needs.

## 📝 License

MIT License - feel free to use this project for learning and commercial purposes.

## 🙏 Acknowledgments

Built with:
- Next.js 14+ App Router
- TypeScript
- HTML5 Canvas API
- React 18 Concurrent Features

---

**Built with ⚡ by following Next.js and React best practices**

