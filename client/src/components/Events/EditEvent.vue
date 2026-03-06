<template>
  <div>
    <h1>แก้ไข Event</h1>

    <form v-if="event" @submit.prevent="updateEvent">
      <p>ชื่อกิจกรรม: 
        <input type="text" v-model="event.title" />
      </p>

      <p>รายละเอียด: 
        <input type="text" v-model="event.description" />
      </p>

      <p>สถานที่: 
        <input type="text" v-model="event.location" />
      </p>

      <p>
        <button type="submit">บันทึกการแก้ไข</button>
      </p>
    </form>

  </div>
</template>

<script>
import EventsService from "../../services/EventsService"

export default {
  data() {
    return {
      event: null
    }
  },

  async mounted() {
    const eventId = this.$route.params.eventId
    const response = await EventsService.show(eventId)
    this.event = response.data
  },

  methods: {
    async updateEvent() {
      const eventId = this.$route.params.eventId
      await EventsService.put(eventId, this.event)
      this.$router.push({ name: "events" })
    }
  }
}
</script>

<style scoped>
</style>