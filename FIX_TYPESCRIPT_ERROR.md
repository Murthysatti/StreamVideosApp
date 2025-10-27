# Fix TypeScript "className" Error

## Problem
Getting TypeScript error: `Property 'className' does not exist on type 'ViewProps'`

This happens because TypeScript doesn't know about NativeWind's className prop.

## ✅ Solution Applied

I've created the necessary type declaration files:

### 1. Created `nativewind-env.d.ts` (root)
```typescript
/// <reference types="nativewind/types" />
```

### 2. Created `src/types/nativewind.d.ts`
```typescript
/// <reference types="nativewind/types" />

import 'react-native';

declare module 'react-native' {
  interface ViewProps {
    className?: string;
  }
  interface TextProps {
    className?: string;
  }
  interface ImageProps {
    className?: string;
  }
  // ... etc for all RN components
}
```

### 3. Updated `tsconfig.json`
```json
{
  "extends": "@react-native/typescript-config",
  "compilerOptions": {
    "types": ["nativewind/types"]
  },
  "include": ["**/*.ts", "**/*.tsx", "nativewind-env.d.ts"],
  "exclude": ["**/node_modules", "**/Pods"]
}
```

---

## 🔧 Steps to Fix

### Step 1: Clear TypeScript Cache

Close your editor (VS Code, etc.) and reopen it to reload TypeScript.

### Step 2: Clear Metro Cache

```bash
cd "C:\Users\Guest_03\Desktop\Native App\VideoStreamApp"

# Clear Metro cache
npx react-native start --reset-cache
```

### Step 3: Clear Build Cache (if needed)

```bash
# Clear Android build cache
cd android
.\gradlew clean
cd ..

# Clear watchman cache
watchman watch-del-all

# Clear npm cache
npm start -- --reset-cache
```

### Step 4: Rebuild the App

```bash
# Kill any running Metro bundler (Ctrl+C)

# Start fresh
npm start

# In another terminal
npm run android
```

---

## 🚨 If Error Persists

### Option 1: Restart Your Editor

1. Close VS Code completely
2. Delete `.vscode` folder (if exists)
3. Reopen VS Code
4. Wait for TypeScript to reload

### Option 2: Reinstall NativeWind

```bash
npm uninstall nativewind
npm install nativewind@^4.0.0
```

### Option 3: Check Your Editor's TypeScript Version

In VS Code:
1. Open any `.tsx` file
2. Click on TypeScript version in bottom right
3. Select "Use Workspace Version"

---

## 📝 Verify the Fix

Create a test file:

```typescript
// TestNativeWind.tsx
import React from 'react';
import { View, Text } from 'react-native';

const Test = () => {
  return (
    <View className="flex-1 bg-red-500">
      <Text className="text-white text-2xl">
        If this compiles, NativeWind types are working!
      </Text>
    </View>
  );
};

export default Test;
```

If this compiles without errors, you're good to go!

---

## ✅ What Should Work Now

After applying the fix:

- ✅ `className` prop recognized on all React Native components
- ✅ TypeScript autocomplete for Tailwind classes
- ✅ No more "Property 'className' does not exist" errors
- ✅ Full IntelliSense support for NativeWind

---

## 🎯 Expected Behavior

```tsx
// This should NOT show TypeScript error:
<View className="flex-1 bg-white p-4">
  <Text className="text-2xl font-bold">Hello</Text>
</View>
```

---

## 🐛 Still Having Issues?

### Check 1: NativeWind Version
```bash
npm list nativewind
# Should show: nativewind@4.2.1 or higher
```

### Check 2: Babel Config
Make sure `babel.config.js` has:
```javascript
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'nativewind/babel',
    'react-native-reanimated/plugin',
  ],
};
```

### Check 3: Tailwind Config
Make sure `tailwind.config.js` exists:
```javascript
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: { extend: {} },
  plugins: [],
};
```

---

## 🔄 Quick Fix Commands

Run these in order:

```bash
# 1. Clear all caches
rm -rf node_modules
npm install

# 2. Clear Metro cache
npx react-native start --reset-cache
```

In another terminal:

```bash
# 3. Rebuild app
npm run android
```

---

## ✅ Summary

The TypeScript error is fixed by:
1. ✅ Adding type declarations for NativeWind
2. ✅ Updating tsconfig.json
3. ✅ Clearing caches
4. ✅ Restarting editor and Metro

**The className prop should now work everywhere!** 🎉

---

## 📞 Still Stuck?

If the error persists after trying everything:

1. Check you're using TypeScript 5.x (not 4.x)
2. Verify NativeWind v4.x is installed
3. Make sure all type declaration files are in the right place
4. Try deleting `node_modules` and reinstalling

The type declarations I created should resolve the issue. Just restart your editor and Metro bundler!
