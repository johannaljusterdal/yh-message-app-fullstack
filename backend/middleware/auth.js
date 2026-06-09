import jwt from "jsonwebtoken"
import { User } from "../models/User.js"

export const authenticateUser = async (req, res, next) => {
  const token = req.headers.authorization?.replace("Bearer ", "")
  if (!token) {
    return res.status(401).json({ success: false, message: "No token provided" })
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
  const user = await User.findById(decoded.userId)
    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" })
    }
  // Här vill vi inte berätta att användare inte finns för att inte ge bort information till en potentiell angripare. Det är bättre att bara säga att token är ogiltig, oavsett om det är för att token är felaktig eller för att användaren inte finns.
    req.user = user
    next()
  } catch (err) {
    res.status(401).json({ success: false, message: "Invalid token" })
  }
}
