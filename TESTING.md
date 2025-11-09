# 🧪 Testing Instructions

## Quick Start Testing

1. **Install and Run**
```bash
npm install
npm run dev
```

2. **Open Browser**
   - Navigate to http://localhost:3000
   - Click "Launch Dashboard"

3. **Verify Performance**
   - Check the performance monitor (top-right corner)
   - FPS should be 55-60
   - Frame time should be <18ms

## Performance Test Scenarios

### Test 1: Initial Load Performance
**Goal**: Verify smooth initial rendering with 10,000 points

1. Open dashboard
2. Observe FPS in performance monitor
3. **Expected**: 58-60 FPS within 2 seconds

### Test 2: Real-time Update Performance
**Goal**: Maintain 60 FPS during data streaming

1. Ensure "Start Stream" is active
2. Observe FPS over 60 seconds
3. **Expected**: Consistent 55-60 FPS, no degradation

### Test 3: Memory Stability
**Goal**: No memory leaks over extended runtime

1. Open Chrome DevTools → Performance Monitor
2. Run dashboard for 5+ minutes
3. **Expected**: Memory stays <100MB, no continuous growth

### Test 4: Interaction Responsiveness
**Goal**: All interactions respond in <100ms

1. Change filters and time ranges
2. Switch between chart types
3. Scroll through data table
4. **Expected**: Instant response, no lag

### Test 5: Data Scale Test
**Goal**: Handle large datasets

1. Edit `app/dashboard/page.tsx`
2. Change `initialCount={10000}` to `initialCount={20000}`
3. Restart dev server
4. **Expected**: Still maintains 45-55 FPS

### Test 6: Virtual Scrolling
**Goal**: Efficient table rendering

1. Scroll through data table rapidly
2. Check FPS during scrolling
3. **Expected**: Smooth scrolling at 60 FPS

## Browser-Specific Testing

### Chrome (Recommended)
- Best performance (60 FPS with 15,000 points)
- Full Canvas optimization
- Memory profiling available

### Firefox
- Good performance (55-58 FPS with 15,000 points)
- Slightly slower Canvas rendering
- Excellent DevTools

### Safari
- Acceptable performance (50-55 FPS with 10,000 points)
- Canvas optimization less aggressive
- Test on macOS for best results

### Edge
- Similar to Chrome (Chromium-based)
- 58-60 FPS with 15,000 points

## Mobile Testing

### Responsive Design Test
1. Open Chrome DevTools
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test various screen sizes:
   - iPhone 12 Pro (390x844)
   - iPad Pro (1024x1366)
   - Galaxy S20 (360x800)

**Expected**: Charts resize properly, all controls accessible

### Touch Interaction Test
1. Use device emulation with touch
2. Test scrolling in data table
3. Test control interactions

## Performance Debugging

### If FPS is Low (<50)

1. **Check Browser**
   - Use Chrome for best performance
   - Disable browser extensions
   - Close other tabs

2. **Check Data Volume**
   - Reduce `initialCount` in DataProvider
   - Increase `updateInterval` (slower updates)

3. **Check Hardware**
   - Close other applications
   - Ensure adequate RAM available
   - Check GPU acceleration enabled

### If Memory Increases Continuously

1. **Check Console**
   - Look for error messages
   - Check for infinite loops

2. **Profile Memory**
   - Chrome DevTools → Memory → Take Heap Snapshot
   - Compare snapshots over time

3. **Verify Cleanup**
   - Check all useEffect cleanup functions
   - Verify interval/timeout clearance

## Automated Testing

### Performance Metrics Collection

```javascript
// Run in browser console
const metrics = {
  fps: [],
  memory: [],
};

// Collect for 60 seconds
const interval = setInterval(() => {
  const perfMonitor = document.querySelector('.performance-monitor');
  if (perfMonitor) {
    const fps = parseInt(perfMonitor.textContent.match(/FPS: (\d+)/)[1]);
    metrics.fps.push(fps);
    
    if (performance.memory) {
      metrics.memory.push(performance.memory.usedJSHeapSize / 1048576);
    }
  }
}, 1000);

setTimeout(() => {
  clearInterval(interval);
  console.log('Average FPS:', metrics.fps.reduce((a,b) => a+b) / metrics.fps.length);
  console.log('Max Memory:', Math.max(...metrics.memory), 'MB');
}, 60000);
```

## Lighthouse Testing

1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Select "Performance" category
4. Run audit

**Expected Scores**:
- Performance: 85-95
- Accessibility: 90+
- Best Practices: 90+
- SEO: 100

## Load Testing

### Simulating High Data Volume

Edit `components/providers/DataProvider.tsx`:

```typescript
<DataProvider 
  initialCount={25000}    // Increase from 10000
  updateInterval={50}     // Faster updates
  maxPoints={30000}       // Higher limit
>
```

**Monitor**: FPS should stay above 40-45

## Common Issues & Solutions

### Issue: Chart not rendering
**Solution**: Check browser console, ensure Canvas is supported

### Issue: Performance degradation over time
**Solution**: Check memory leaks, verify cleanup in useEffect

### Issue: Lag during filtering
**Solution**: Increase debounce time on filter inputs

### Issue: Table scrolling slow
**Solution**: Reduce visible row count in useVirtualization

## Reporting Issues

When reporting performance issues, include:

1. **Browser & Version**
2. **Operating System**
3. **Hardware Specs** (CPU, RAM)
4. **Data Count** (from settings)
5. **FPS Reading** (from monitor)
6. **Memory Usage** (from DevTools)
7. **Console Errors** (if any)

## Success Criteria

✅ Dashboard loads in <3 seconds  
✅ FPS stays 55-60 with 10,000 points  
✅ Memory stays stable over 10+ minutes  
✅ All interactions respond in <100ms  
✅ Virtual scrolling is smooth  
✅ No console errors  
✅ Works on mobile devices  

---

**Happy Testing! 🚀**

