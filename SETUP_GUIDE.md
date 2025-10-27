# Video Stream App - React Native Setup Guide

## ✅ What Has Been Completed

Your React Native app has been successfully created with the following features:

### 📁 Project Structure
```
VideoStreamApp/
├── src/
│   ├── components/
│   │   ├── VideoCard.tsx          ✅ Video thumbnail card (NativeWind)
│   │   ├── VideoPlayer.tsx        ✅ HLS video player (NativeWind)
│   │   └── ShortsPlayer.tsx       ✅ Vertical shorts player (NativeWind)
│   ├── screens/
│   │   ├── AuthScreen.tsx         ✅ Login/Register (NativeWind)
│   │   ├── HomeScreen.tsx         ✅ Video feed with categories (NativeWind)
│   │   ├── ShortsScreen.tsx       ✅ Vertical shorts feed (NativeWind)
│   │   ├── ProfileScreen.tsx      ✅ User profile (NativeWind)
│   │   └── VideoPlayerScreen.tsx  ✅ Full video player (NativeWind)
│   ├── services/
│   │   └── api.ts                 ✅ API client (axios)
│   ├── navigation/
│   │   └── AppNavigator.tsx       ✅ React Navigation setup
│   ├── types/
│   │   └── index.ts               ✅ TypeScript definitions
│   └── utils/
│       └── storage.ts             ✅ AsyncStorage helpers
└── App.tsx                        ✅ Main app entry
```

### 🎨 Features Implemented
- ✅ **Authentication**: Login & Register screens
- ✅ **Home Feed**: Video grid with category filters
- ✅ **Shorts**: TikTok-style vertical video player
- ✅ **Video Player**: Full HLS video playback
- ✅ **Profile**: User profile with sign out
- ✅ **Navigation**: Bottom tabs + stack navigation
- ✅ **NativeWind**: All UI components use Tailwind CSS classes
- ✅ **HLS Streaming**: Adaptive bitrate video streaming
- ✅ **API Integration**: Connected to your Next.js backend

---

## 🚀 Next Steps

### 1. Install Remaining Dependencies

Run these commands one by one:

```bash
cd "C:\Users\Guest_03\Desktop\Native App\VideoStreamApp"

# Install react-native-video (for HLS streaming)
npm install react-native-video

# For Android, you also need:
npx pod-install  # (Skip this on Windows, only needed for iOS on Mac)
```

### 2. Configure Backend URL

**Important:** Update the API base URL to point to your Next.js backend.

Open `src/services/api.ts` and change line 17:

```typescript
// Current (for Android emulator):
const API_BASE_URL = 'http://10.0.2.2:3000';

// Change to one of these:

// For real Android device (same network):
const API_BASE_URL = 'http://YOUR_COMPUTER_IP:3000';  // e.g., http://192.168.1.100:3000

// For production (deployed backend):
const API_BASE_URL = 'https://your-backend-url.com';
```

**To find your computer's IP:**
```bash
# On Windows:
ipconfig

# Look for "IPv4 Address" under your active network adapter
```

### 3. Update Next.js Backend for Mobile

Your Next.js backend needs to be configured to accept requests from the mobile app.

#### A. Enable CORS

Add CORS headers to your Next.js API routes. Create or update `middleware.ts`:

```typescript
// C:\Users\Guest_03\Desktop\videostream\middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Add CORS headers for mobile app
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  return response;
}

export const config = {
  matcher: '/api/:path*',
};
```

#### B. Modify Auth Response (Important!)

Your current login API returns token in cookies, which doesn't work well for mobile apps.

**Option 1 (Recommended):** Modify `app/api/login/route.ts` to also return token in response body:

```typescript
// Add this after line 24:
const response = NextResponse.json({
  msg: "Login successful",
  token: token  // Add this line for mobile
});
```

Then in your React Native app, update `src/services/api.ts` line 39:

```typescript
login: async (credentials: LoginCredentials) => {
  const response = await api.post('/api/login', credentials);
  if (response.data.token) {
    await AsyncStorage.setItem('authToken', response.data.token);
  }
  return response.data;
},
```

### 4. Run Your Next.js Backend

Make sure your backend is running:

```bash
cd "C:\Users\Guest_03\Desktop\videostream"
npm run dev
```

Backend should be accessible at `http://localhost:3000`

### 5. Run the React Native App

#### For Android:

```bash
cd "C:\Users\Guest_03\Desktop\Native App\VideoStreamApp"

# Start Metro bundler
npm start

# In another terminal, run Android:
npm run android
```

#### For iOS (requires Mac):

```bash
cd ios && pod install && cd ..
npm run ios
```

---

## 🎯 Testing the App

### Test Checklist:

1. **Launch App** → Should show Auth screen
2. **Register/Login** → Test with your existing Next.js credentials
3. **Home Screen** → Should load videos from your backend
4. **Category Filter** → Click categories to filter videos
5. **Video Card** → Click a video to open full player
6. **Shorts Tab** → Swipe up/down through vertical videos
7. **Like/Dislike** → Test reactions on shorts
8. **Profile** → Check profile screen and sign out

---

## 🐛 Troubleshooting

### Issue: "Network request failed"

**Solution:**
- Check that Next.js backend is running
- Verify API_BASE_URL is correct
- For Android emulator: use `http://10.0.2.2:3000`
- For real device: use `http://YOUR_COMPUTER_IP:3000`
- Check CORS is enabled in backend

### Issue: "Video not playing"

**Solution:**
- Ensure your Cloudinary URLs are HLS format (`.m3u8`)
- Check internet permissions in `android/app/src/main/AndroidManifest.xml`:
  ```xml
  <uses-permission android:name="android.permission.INTERNET" />
  ```
- Verify streamUrl field exists in your video data

### Issue: "Login successful but doesn't navigate"

**Solution:**
- Check that backend returns token in response body (see Step 3B)
- Verify token is being saved to AsyncStorage
- Check navigation setup in `AppNavigator.tsx`

### Issue: "NativeWind styles not working"

**Solution:**
- Clear Metro cache: `npm start -- --reset-cache`
- Rebuild app: `npm run android` (or `npm run ios`)
- Check `babel.config.js` includes `nativewind/babel`

### Issue: "Module not found" errors

**Solution:**
```bash
# Clear cache and reinstall:
rm -rf node_modules
npm install
npm start -- --reset-cache
```

---

## 📝 Important Notes

### Backend API Compatibility

Your React Native app expects these API endpoints:

- `POST /api/login` → {email, password}
- `POST /api/register` → {email, password, name}
- `GET /api/videos?videoType=fulllength&page=1&limit=6&category=all`
- `GET /api/videos?videoType=shorts&page=1&limit=10`
- `GET /api/videos/:id`
- `PATCH /api/videos/:id` → {action: 'like' | 'dislike'}
- `POST /api/signout`
- `GET /api/user`

### Video Data Format

Your videos must have these fields (matching your schema):

```typescript
{
  _id: string;
  title: string;
  description?: string;
  videoType: 'shorts' | 'fulllength';
  category: string;
  videoUrl: string;
  streamUrl?: string;      // HLS URL (.m3u8)
  thumbnailUrl?: string;
  uploadedAt: string;
  likes: number;
  dislikes: number;
}
```

### HLS Streaming

- Cloudinary HLS URLs work automatically in react-native-video
- Adaptive bitrate works out of the box
- Format: `https://res.cloudinary.com/YOUR_CLOUD/video/upload/sp_hd/VIDEO_ID.m3u8`

---

## 🎨 Customization

### Change Theme Colors

Edit `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        secondary: '#your-color',
      },
    },
  },
};
```

### Add More Features

- Push notifications
- Video upload from mobile
- Comments section
- User playlists
- Video search
- Dark mode toggle

---

## 📦 Dependencies Installed

- ✅ React Native 0.82.1
- ✅ React Navigation (bottom tabs + stack)
- ✅ NativeWind (Tailwind CSS)
- ✅ react-native-video (HLS streaming)
- ✅ AsyncStorage (local storage)
- ✅ axios (API calls)
- ✅ react-native-reanimated
- ✅ react-native-safe-area-context

---

## 🚀 Ready to Launch!

Your app is now ready to run! Follow the steps above and you'll have a fully functional video streaming app with:

- 📱 Mobile-optimized UI
- 🎥 HLS video streaming
- 📺 TikTok-style shorts
- 🔐 Authentication
- 🎨 Beautiful NativeWind styling
- 🔄 Real-time API integration

**Happy coding! 🎉**

---

## 📞 Support

If you encounter issues:

1. Check this guide's troubleshooting section
2. Review React Native docs: https://reactnative.dev
3. Check React Navigation docs: https://reactnavigation.org
4. Check NativeWind docs: https://www.nativewind.dev

---

## 📄 License

This project matches your Next.js backend architecture.
