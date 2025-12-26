const express = require('express')
const {
  getScheduledWorkouts,
  createScheduledWorkout
} = require('../controllers/scheduledWorkoutController')

const router = express.Router()

router.get('/', getScheduledWorkouts)
router.post('/', createScheduledWorkout)

module.exports = router
