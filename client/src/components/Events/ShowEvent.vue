<template>
  <div>
    <h1>ดูข้อมูล Event</h1>

    <div v-if="event">
      <p>ชื่อกิจกรรม: {{ event.title }}</p>
      <p>รายละเอียด: {{ event.description }}</p>
      <p>สถานที่: {{ event.location }}</p>
    </div>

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
  }
}
</script>