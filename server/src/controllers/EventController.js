const { Event } = require('../models')

module.exports = {
  // ดึงข้อมูลทั้งหมด (INDEX)
  async index (req, res) {
    try {
      const events = await Event.findAll()
      res.send(events)
    } catch (err) {
      res.status(500).send({
        error: 'The events information was incorrect'
      })
    }
  },

  // สร้าง Event ใหม่ (POST) - แก้จาก create เป็น post เพื่อให้ตรงกับ Service
  async post (req, res) {
    try {
      const event = await Event.create(req.body)
      res.send(event.toJSON())
    } catch (err) {
      res.status(500).send({
        error: 'Create event failed'
      })
    }
  },

  // แก้ไขข้อมูล (PUT)
  async put (req, res) {
    try {
      await Event.update(req.body, {
        where: {
          id: req.params.eventId
        }
      })
      res.send(req.body)
    } catch (err) {
      res.status(500).send({
        error: 'Update event incorrect'
      })
    }
  },

  // ลบข้อมูล (DELETE) - แก้จาก remove เป็น delete เพื่อให้ตรงกับ Service
  async delete (req, res) {
    try {
      const event = await Event.findOne({
        where: {
          id: req.params.eventId
        }
      })
      if (!event) {
        return res.status(403).send({
          error: 'The event information was incorrect'
        })
      }
      await event.destroy()
      res.send(event)
    } catch (err) {
      res.status(500).send({
        error: 'The event information was incorrect'
      })
    }
  },

  // ดูข้อมูลรายตัว (SHOW)
  async show (req, res) {
    try {
      const event = await Event.findByPk(req.params.eventId)
      res.send(event)
    } catch (err) {
      res.status(500).send({
        error: 'The event information was incorrect'
      })
    }
  }
}