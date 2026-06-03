import mongoose from "mongoose"

const messageSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true
  //Här måste det finnas en ordbegränsning i hur långt meddelandet får vara, så att det inte tar upp för mycket plats i databasen.
  //Strängen måste vara krypterad innan den skickas hit och sparas i databasen
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
createdAt: {
    type: Date,
    default: Date.now,
  },
})

export const Message = mongoose.model("Message", messageSchema)
