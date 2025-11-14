# React Native App Crash Troubleshooting Guide

## Issues Fixed

### 1. ✅ Disabled New Architecture
**Problem**: The React Native New Architecture (Fabric) was enabled, which is experimental and causes crashes with many libraries.
**Fix**: Changed `"newArchEnabled": false` in `app.json`

### 2. ✅ Added Error Boundary
**Problem**: No error boundary to catch and handle crashes gracefully.
**Fix**: Created `ErrorBoundary.tsx` component and wrapped the app in `_layout.tsx`

### 3. ✅ Fixed Video Player Memory Leaks
**Problem**: Video players were created outside `useEffect`, causing memory leaks on each render.
**Fix**: Moved video player initialization to `useEffect` with proper cleanup in `user-profile.tsx`

### 4. ✅ Fixed Notifications Re-render Issue
**Problem**: Notifications array was recreated on every render, causing performance issues.
**Fix**: Moved data outside component and added `useMemo` for filtering in `notifications.tsx`

---

## Additional Recommendations

### 1. Version Compatibility Issues
⚠️ **React 19 with React Native 0.81 is incompatible**

Your `package.json` shows:
- React: 19.1.0
- React Native: 0.81.4

React Native 0.81 expects React 18. Downgrade React:

```bash
npm install react@18.2.0 react-dom@18.2.0
```

### 2. Clean Build Required

After these changes, perform a clean build:

```bash
# Clear cache
npx expo start -c

# Or for a full clean
rm -rf node_modules
npm install
npx expo prebuild --clean
```

### 3. Test on Physical Device

Expo Go has limitations. Test your build:
```bash
# Android
npx expo run:android

# iOS
npx expo run:ios
```

### 4. Monitor for Specific Crashes

Check logs for specific errors:
```bash
# Android logs
npx react-native log-android

# iOS logs
npx react-native log-ios
```

### 5. Common Crash Causes to Check

- **Image Loading**: Large images can cause OOM (Out of Memory) crashes
- **Async Operations**: Ensure all promises have error handlers
- **Navigation**: Check for navigation loops or invalid routes
- **Third-party Libraries**: Some libraries may not be compatible with Expo

### 6. Performance Improvements

Add to your screens:
```tsx
import { memo } from 'react';

const MyScreen = memo(() => {
  // component code
});
```

---

## Testing Steps

1. **Clear cache and restart**:
   ```bash
   npx expo start -c
   ```

2. **Test in emulator**: Run for 5-10 minutes, navigate between screens

3. **Test on physical device**: Install via Expo Go or development build

4. **Monitor console**: Watch for warnings and errors

---

## If Crashes Continue

1. Check specific error messages in console
2. Test individual screens to isolate the problem
3. Temporarily remove suspect libraries
4. Create a development build instead of using Expo Go:
   ```bash
   eas build --profile development --platform android
   ```

---

## Prevention Tips

1. ✅ Always use Error Boundaries
2. ✅ Clean up effects (timers, subscriptions, players)
3. ✅ Use `useMemo` and `useCallback` for expensive operations
4. ✅ Avoid creating objects/arrays in render
5. ✅ Handle all promise rejections
6. ✅ Test on low-end devices
7. ✅ Monitor memory usage

---

## Quick Commands

```bash
# Clear all caches
npx expo start -c

# Reset metro bundler
rm -rf .expo
rm -rf node_modules/.cache

# Reinstall dependencies
rm -rf node_modules
npm install

# Check for updates
npx expo-doctor

# Build for production
eas build --platform android
```
