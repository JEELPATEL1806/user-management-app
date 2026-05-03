const User = require("../models/User");
const bcrypt = require("bcryptjs");

// get all users
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// get single user
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// create user
const createUser = async (req, res) => {
  const { name, email, password, role, phone } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: role || "user",
      phone: phone || "",
    });

    await user.save();

    // emit socket event
    req.io.emit("user_added", {
      message: `New user "${name}" was added`,
    });

    res.status(201).json({ message: "User created", user: { ...user._doc, password: undefined } });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

// update user
const updateUser = async (req, res) => {
  const { name, email, role, phone, password } = req.body;

  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = name || user.name;
    user.email = email || user.email;
    user.role = role || user.role;
    user.phone = phone !== undefined ? phone : user.phone;

    if (password && password.length > 0) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();

    res.json({ message: "User updated successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

// delete user
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const deletedName = user.name;
    await User.findByIdAndDelete(req.params.id);

    // emit socket event
    req.io.emit("user_deleted", {
      message: `User "${deletedName}" was deleted`,
    });

    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser };
