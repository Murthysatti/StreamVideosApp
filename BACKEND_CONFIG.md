# Backend Configuration for Mobile App

Your Next.js backend needs minor modifications to work with the React Native mobile app.

---

## 🔧 Required Changes

### 1. Enable CORS

Mobile apps require CORS headers. Add this to your Next.js project:

#### Create/Update `middleware.ts` in your Next.js project root:

**Path:** `C:\Users\Guest_03\Desktop\videostream\middleware.ts`

```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // CORS headers for mobile app
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, DELETE, PATCH, OPTIONS'
  );
  response.headers.set(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization'
  );

  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    return new NextResponse(null, { status: 200, headers: response.headers });
  }

  return response;
}

export const config = {
  matcher: '/api/:path*',
};
```

---

### 2. Update Login API (IMPORTANT!)

Your current login returns token in cookies, which doesn't work for mobile apps.

#### Modify: `app/api/login/route.ts`

**Current code (line 24-33):**
```typescript
const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "48h" });

const response = NextResponse.json({ msg: "Login successful" });
response.cookies.set("token", token, {
  httpOnly: true,
  secure: false,
  path: "/",
  maxAge: 60 * 60 * 24 * 2,
  sameSite: "strict",
});
```

**Change to:**
```typescript
const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "48h" });

const response = NextResponse.json({
  msg: "Login successful",
  token: token  // 👈 ADD THIS LINE - Return token in body for mobile
});

// Keep cookie for web compatibility
response.cookies.set("token", token, {
  httpOnly: true,
  secure: false,
  path: "/",
  maxAge: 60 * 60 * 24 * 2,
  sameSite: "strict",
});
```

This makes it work for both web (cookies) and mobile (token in response).

---

### 3. Update Register API (Same Fix)

#### Modify: `app/api/register/route.ts`

Find where the token is created and response is returned, add `token` to the response body:

```typescript
const token = jwt.sign({ userId: newUser._id }, JWT_SECRET, { expiresIn: "48h" });

const response = NextResponse.json({
  msg: "Registration successful",
  token: token  // 👈 ADD THIS LINE
});

response.cookies.set("token", token, {
  httpOnly: true,
  secure: false,
  path: "/",
  maxAge: 60 * 60 * 24 * 2,
  sameSite: "strict",
});
```

---

### 4. Optional: Update API Response Structure

Your mobile app expects this structure for videos:

```typescript
// Already working! No changes needed ✅
GET /api/videos?videoType=fulllength&page=1&limit=6
Response: { videos: [...] }

GET /api/videos?videoType=shorts&page=1&limit=10
Response: { videos: [...] }

GET /api/videos/:id
Response: { video: {...} }  // Make sure to return {video: ...} not just {...}
```

If your `/api/videos/:id` returns the video directly, wrap it:

```typescript
// In app/api/videos/[id]/route.ts
// Change from:
return NextResponse.json(video);

// To:
return NextResponse.json({ video: video });
```

---

## 🌐 Network Configuration

### For Local Development:

#### Android Emulator:
```typescript
// React Native app uses: http://10.0.2.2:3000
// Your Next.js runs on: http://localhost:3000
```
The emulator maps `10.0.2.2` to your computer's `localhost`.

#### Real Android Device (Same WiFi):
```typescript
// Find your computer's IP:
// Windows: ipconfig
// Look for "IPv4 Address" (e.g., 192.168.1.100)

// React Native app uses: http://192.168.1.100:3000
// Your Next.js runs on: http://localhost:3000

// IMPORTANT: Allow firewall for port 3000
```

#### iOS Simulator:
```typescript
// React Native app uses: http://localhost:3000
// Your Next.js runs on: http://localhost:3000
```
iOS simulator can access localhost directly.

---

## 🔒 Security Considerations

### For Production:

1. **Restrict CORS:**
```typescript
// Instead of '*', use your app's domains:
response.headers.set('Access-Control-Allow-Origin', 'https://your-app-domain.com');
```

2. **Use HTTPS:**
```typescript
const API_BASE_URL = 'https://your-backend.com';
```

3. **Secure JWT Secret:**
```typescript
// Don't hardcode JWT_SECRET in production
// Use environment variables:
const JWT_SECRET = process.env.JWT_SECRET;
```

4. **Token Expiration:**
Your current setup uses 48 hours. Consider shorter expiration with refresh tokens for production.

---

## ✅ Testing Backend Changes

### Test CORS:

```bash
# From mobile app, make a test request:
curl -X GET http://10.0.2.2:3000/api/videos \
  -H "Content-Type: application/json"
```

Should return videos with CORS headers.

### Test Login:

```bash
# Test login returns token in body:
curl -X POST http://10.0.2.2:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password"}'
```

Should return:
```json
{
  "msg": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 📋 Checklist

Before running the mobile app, ensure:

- ✅ CORS middleware added
- ✅ Login API returns token in body
- ✅ Register API returns token in body
- ✅ Next.js backend is running (`npm run dev`)
- ✅ MongoDB is connected
- ✅ Cloudinary URLs are HLS format (.m3u8)
- ✅ Port 3000 is accessible from mobile device
- ✅ Firewall allows connections (if testing on real device)

---

## 🐛 Troubleshooting

### Issue: "Access-Control-Allow-Origin" error

**Solution:**
- Ensure middleware.ts is in the correct location (project root)
- Restart Next.js dev server: `npm run dev`
- Clear browser/app cache

### Issue: Mobile app can't connect to backend

**Solution:**
- Android emulator: Use `http://10.0.2.2:3000`
- Real device: Use `http://YOUR_COMPUTER_IP:3000`
- Check firewall settings
- Ensure both devices on same WiFi

### Issue: Login successful but no token

**Solution:**
- Check login API returns `{token: "..."}` in body
- Verify mobile app saves token to AsyncStorage
- Check console logs in React Native app

### Issue: Videos not loading

**Solution:**
- Verify API returns `{videos: [...]}` format
- Check Cloudinary URLs are accessible
- Ensure streamUrl field contains .m3u8 HLS URL

---

## 🚀 Ready to Test!

After making these changes:

1. **Restart Next.js:**
   ```bash
   cd C:\Users\Guest_03\Desktop\videostream
   npm run dev
   ```

2. **Run React Native app:**
   ```bash
   cd "C:\Users\Guest_03\Desktop\Native App\VideoStreamApp"
   npm start
   npm run android
   ```

3. **Test the flow:**
   - Open app → Auth screen
   - Register/Login → Should navigate to Home
   - Home → Videos should load
   - Click video → Should play
   - Shorts tab → Vertical videos
   - Like/Dislike → Should update

---

## 📝 Summary of Changes

| File | Action | Purpose |
|------|--------|---------|
| `middleware.ts` | **Create** | Enable CORS for mobile |
| `app/api/login/route.ts` | **Modify** | Return token in body |
| `app/api/register/route.ts` | **Modify** | Return token in body |
| `app/api/videos/[id]/route.ts` | **Optional** | Wrap response in {video: ...} |

**All changes are backward compatible with your web app!** 🎉

---

## 💡 Tips

- Keep your Next.js dev server running while developing the mobile app
- Use `console.log` in API routes to debug requests from mobile
- Check Network tab in React Native Debugger to see API calls
- Test on real device for accurate performance metrics

**Your backend is now ready for mobile! 📱**
