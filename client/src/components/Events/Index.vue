<template>
  <div>
    <h2>Get all events</h2>

    <p>จำนวน event: {{ events.length }}</p>

    <button @click="navigateTo('/event/create')">
      สร้าง Event
    </button>

    <hr>

    <div v-for="event in events" :key="event.id">

      <h3>{{ event.title }}</h3>
      <p>{{ event.description }}</p>
      <p>{{ event.location }}</p>

      <button @click="navigateTo('/event/' + event.id)">
        ดูข้อมูล
      </button>

      <button @click="navigateTo('/event/edit/' + event.id)">
        แก้ไข Event
      </button>

      <button @click="deleteEvent(event.id)">
        ลบข้อมูล Event
      </button>

      <hr>

    </div>

  </div>
</template>

<script>

import EventsService from "../../services/EventsService"

export default {

  data() {
    return {
      events: []
    }
  },

  async created() {
    this.refreshData()
  },

  methods: {

    navigateTo(route) {
      this.$router.push(route)
    },

    async refreshData() {
      try {
        const response = await EventsService.index()
        this.events = response.data
      } catch (err) {
        console.log(err)
      }
    },

    async deleteEvent(id) {

      const confirmDelete = confirm("ต้องการลบข้อมูลนี้หรือไม่ ?")

      if (confirmDelete) {

        try {

          await EventsService.delete(id)

          this.refreshData()

        } catch (err) {
          console.log(err)
        }

      }

    }

  }

}
</script>

<style scoped>

button{
  margin-right:10px;
}

</style>