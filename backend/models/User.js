import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    minlength: 2,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
})
// Genom att flytta hashningen direkt till mongoose-databasen minskar vi risken att glömma att hashning måste göras innan en användare sparas i databasen, vilket kan leda till att osäkra lösenord lagras. Det gör också koden mer modulär och lättare att underhålla, eftersom all logik relaterad till användarhantering är samlad i modellen.

export const User = mongoose.model("User", userSchema)
