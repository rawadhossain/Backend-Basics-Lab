const ScheduledWorkout = require('../models/scheduledWorkoutModel')
const User = require('../models/userModel')
const Trainer = require('../models/trainerModel')


const getScheduledWorkouts = async (req, res) => {
  const workouts = await ScheduledWorkout.find({})
    .populate('userId', 'name email membershipType')
    .populate('trainerId', 'name specialization')

  res.status(200).json(workouts)
}

const createScheduledWorkout = async (req, res) => {
  const { userId, trainerId, workoutType, scheduledAt, notes } = req.body

  try {
    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    if (user.membershipType === 'basic') {
      return res.status(403).json({
        error: 'Basic members cannot schedule workouts'
      })
    }

    const trainer = await Trainer.findById(trainerId)
    if (!trainer) {
      return res.status(404).json({ error: 'Trainer not found' })
    }

    if (!trainer.availability) {
      return res.status(400).json({
        error: 'Trainer is not available'
      })
    }

    const scheduledWorkout = await ScheduledWorkout.create({
      userId,
      trainerId,
      workoutType,
      scheduledAt,
      notes
    })

    res.status(200).json(scheduledWorkout)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

module.exports = {
  getScheduledWorkouts,
  createScheduledWorkout
}
