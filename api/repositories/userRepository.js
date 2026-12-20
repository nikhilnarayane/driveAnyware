import { User } from "../models/User.js";

export function findUserById(id) {
  return User.findById(id);
}

export function findUserByEmail(email) {
  return User.findOne({ email });
}

export function userEmailExists(email) {
  return User.exists({ email });
}

export function createUser(userData) {
  return User.create(userData);
}

export function updateUser(user) {
  return user.save();
}

export function findUserByResetToken(hash, now) {
  return User.findOne({
    resetTokenHash: hash,
    resetExpires: { $gt: now },
  });
}

export function findRegularUsers() {
  return User.find({ role: "user" })
    .select("-passwordHash -resetTokenHash -resetExpires")
    .lean();
}

export function updateRegularUser(id, update) {
  return User.findOneAndUpdate({ _id: id, role: "user" }, update, {
    new: true,
  });
}
