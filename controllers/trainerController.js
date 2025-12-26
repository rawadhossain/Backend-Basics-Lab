const Trainer = require('../models/trainerModel')

// get all
const getTrainers = async (req, res) => {
  const trainers = await Trainer.find({}).sort({ createdAt: -1 })
  res.status(200).json(trainers)
}

// get
const getTrainer = async (req, res) => {
  const { id } = req.params

  const trainer = await Trainer.findById(id)

  if (!trainer) {
    return res.status(404).json({ error: 'No such trainer' })
  }

  res.status(200).json(trainer)
}

// create 
const createTrainer = async (req, res) => {
  const { name, email, specialization, experienceYears, availability } = req.body

  try {
    const trainer = await Trainer.create({
      name,
      email,
      specialization,
      experienceYears,
      availability
    })
    res.status(200).json(trainer)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// delete 
const deleteTrainer = async (req, res) => {
  const { id } = req.params

  const trainer = await Trainer.findOneAndDelete({ _id: id })

  if (!trainer) {
    return res.status(400).json({ error: 'No such trainer' })
  }

  res.status(200).json(trainer)
}

// update 
const updateTrainer = async (req, res) => {
  const { id } = req.params

  const trainer = await Trainer.findOneAndUpdate(
    { _id: id },
    { ...req.body }
  )

  if (!trainer) {
    return res.status(400).json({ error: 'No such trainer' })
  }

  res.status(200).json(trainer)
}

module.exports = {
  getTrainers,
  getTrainer,
  createTrainer,
  deleteTrainer,
  updateTrainer
}
