# Firebase Realtime setup for Tenvora

## 1) Enable Authentication
Enable:
- Email/Password
- Google

Authorized domains:
- localhost
- your real domain later

## 2) Enable Realtime Database
Create Realtime Database, then paste `database.rules.json` rules.

## 3) Optional Storage
If you use uploads later, paste `storage.rules` into Storage Rules.

## 4) Chat path structure
- support_threads/{uid}/meta
- support_threads/{uid}/messages/{messageId}

## 5) Recommended meta fields
- userId
- userName
- userEmail
- locale
- status
- createdAt
- updatedAt
- lastMessage
- lastMessageAt

## 6) Enable App Check
Recommended for better protection.
