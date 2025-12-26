const express = require('express')
const {
  getTrainers,
  getTrainer,
  createTrainer,
  deleteTrainer,
  updateTrainer
} = require('../controllers/trainerController')

const router = express.Router()

router.get('/', getTrainers)
router.get('/:id', getTrainer)
router.post('/', createTrainer)
router.delete('/:id', deleteTrainer)
router.patch('/:id', updateTrainer)

module.exports = router
