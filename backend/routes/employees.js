const express = require('express')
const Employee = require('../models/Employee')
const auth = require('../middleware/auth')
const multer = require('multer')
const path = require('path')

const router = express.Router()

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'))
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + file.originalname
    cb(null, unique)
  }
})

const upload = multer({ storage })

router.post('/', auth, upload.single('profileImage'), async (req, res) => {
  try {
    const data = req.body
    if (req.file) {
      data.profileImage = `/uploads/${req.file.filename}`
    }
    const employee = await Employee.create(data)
    res.status(201).json(employee)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/', auth, async (req, res) => {
  try {
    const { department, position } = req.query
    const filter = {}
    if (department) filter.department = department
    if (position) filter.position = position
    const employees = await Employee.find(filter)
    res.json(employees)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/:id', auth, async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id)
    if (!employee) return res.status(404).json({ message: 'Not found' })
    res.json(employee)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.put('/:id', auth, upload.single('profileImage'), async (req, res) => {
  try {
    const data = req.body
    if (req.file) {
      data.profileImage = `/uploads/${req.file.filename}`
    }
    const employee = await Employee.findByIdAndUpdate(req.params.id, data, { new: true })
    if (!employee) return res.status(404).json({ message: 'Not found' })
    res.json(employee)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.delete('/:id', auth, async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id)
    if (!employee) return res.status(404).json({ message: 'Not found' })
    res.json({ message: 'Deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

router.get('/search/filter', auth, async (req, res) => {
  try {
    const { department, position } = req.query
    const filter = {}
    if (department) filter.department = department
    if (position) filter.position = position
    const employees = await Employee.find(filter)
    res.json(employees)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router
