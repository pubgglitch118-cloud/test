{
  "rules": {
    "support_threads": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid",
        "messages": {
          ".indexOn": ["createdAt"]
        }
      }
    }
  }
}
