# 💬 Chatly

A modern real-time chat application built with React Native, Firebase, and WebRTC.

Chatly focuses on meaningful conversations with a premium user experience inspired by modern glassmorphism design principles.

---

## ✨ Features

### 🔐 Authentication
- Email & Password Authentication
- Google Sign-In
- Persistent Login Sessions
- User Profile Management

### 💬 Real-Time Messaging
- One-to-One Chats
- Real-Time Message Delivery
- Typing Indicators
- Message Status (Sent, Delivered, Seen)
- Online / Offline Presence

### 📞 Voice & Video Calling
- Voice Calling using WebRTC
- Video Calling using WebRTC
- Call Controls (Mute, Speaker, Camera Toggle)
- Incoming / Outgoing Call Screens

### 👤 User Profiles
- Profile Picture
- Bio
- Personal Details
- User Presence Status

### 🎨 Modern UI
- Light Glassmorphism Design
- Frosted Glass Effects
- Smooth Animations
- Responsive Layout
- iOS Inspired Experience

### 🔔 Notifications
- Push Notifications
- Call Notifications
- Message Alerts

---

## 🛠️ Tech Stack

### Frontend

- React Native CLI
- TypeScript
- React Navigation
- React Native Reanimated
- React Native Linear Gradient

### Backend

- Firebase Authentication
- Cloud Firestore
- Firebase Cloud Messaging (FCM)

### Real-Time Communication

- WebRTC
- STUN/TURN Servers
- Firebase Signaling

---

## 📂 Project Structure

```txt
src
│
├── assets
│   ├── fonts
│   ├── images
│   └── icons
│
├── components
│   ├── common
│   ├── chat
│   └── call
│
├── screens
│   ├── Auth
│   ├── Home
│   ├── Chat
│   ├── Profile
│   ├── Settings
│   └── Call
│
├── navigation
│
├── hooks
│   ├── useAuth
│   ├── useChats
│   ├── useMessages
│   ├── useCall
│   └── useOnlineStatus
│
├── services
│   ├── firebase
│   ├── auth
│   ├── firestore
│   └── webrtc
│
├── utils
│
├── constants
│
└── types
```

---

## 🚀 Planned Features

- [x] Authentication
- [x] Glassmorphism Welcome Screen
- [ ] Chat List Screen
- [ ] Real-Time Messaging
- [ ] Group Chats
- [ ] Media Sharing
- [ ] Voice Calls
- [ ] Video Calls
- [ ] Push Notifications
- [ ] Read Receipts
- [ ] User Search
- [ ] Dark Mode

---

## 🏗️ WebRTC Flow

```txt
User A
   |
   | Offer
   v
Firebase Signaling
   ^
   | Answer
   |
User B
```

### Call Process

1. User initiates a call.
2. Offer is created through WebRTC.
3. Offer is stored in Firebase.
4. Receiver fetches the offer.
5. Receiver creates an answer.
6. Answer is stored in Firebase.
7. ICE candidates are exchanged.
8. Peer-to-peer connection is established.
9. Audio/Video stream starts.

---

## 🎯 Vision

Chatly is designed to provide a beautiful and modern communication experience with real-time messaging and seamless WebRTC-powered voice and video calls.

---

## 📜 License

Made with ❤️ using React Native, Firebase and WebRTC.