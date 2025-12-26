const User = require('../models/userModel')

// get all 
const getUsers = async (req, res) => {
  const users = await User.find({}).sort({ createdAt: -1 })
  res.status(200).json(users)
}

// get 
const getUser = async (req, res) => {
  const { id } = req.params

  const user = await User.findById(id)

  if (!user) {
    return res.status(404).json({ error: 'No such user' })
  }

  res.status(200).json(user)
}

// create 
const createUser = async (req, res) => {
  const { name, email, age, membershipType } = req.body

  try {
    const user = await User.create({
      name,
      email,
      age,
      membershipType
    })
    res.status(200).json(user)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// delete
const deleteUser = async (req, res) => {
  const { id } = req.params

  const user = await User.findOneAndDelete({ _id: id })

  if (!user) {
    return res.status(400).json({ error: 'No such user' })
  }

  res.status(200).json(user)
}

// update
const updateUser = async (req, res) => {
  const { id } = req.params

  const user = await User.findOneAndUpdate(
    { _id: id },
    { ...req.body }
  )

  if (!user) {
    return res.status(400).json({ error: 'No such user' })
  }

  res.status(200).json(user)
}

module.exports = {
  getUsers,
  getUser,
  createUser,
  deleteUser,
  updateUser
}
