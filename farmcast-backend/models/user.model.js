const mongoose = require("mongoose");
const UserSchema = new mongoose.Schema(
  {
    firstname: { type: String, required: true, trim: true },
    lastname: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: { type: String, required: true, select: false, trim: true },
    farmname: { type: String, default: "", trim: true },

    location: { type: Object, default: null },
    deleted: { type: Boolean, default: false },
  },
  { timestamps: true, strict: "throw" },
);

const UserModel = mongoose.model("user", UserSchema);

module.exports = UserModel;
