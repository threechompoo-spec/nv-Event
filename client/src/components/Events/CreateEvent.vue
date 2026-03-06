<template>
  <div>
    <h1>สร้าง Event</h1>
    <form v-on:submit.prevent="createEvent">
      <p>ชื่อกิจกรรม: <input type="text" v-model="event.title" /></p>
      <p>รายละเอียด: <input type="text" v-model="event.description" /></p>      <p>สถานที่: <input type="text" v-model="event.location" /></p>
      <p><button type="submit">สร้าง Event</button></p>
    </form>
  </div>
</template>

<script>
import EventsService from "../../services/EventsService";

export default {
 data() {
    return {
      event: {
        title: "",
        description: "", // เปลี่ยนจาก detail เป็น description
        location: "",
        organizer: ""    // เพิ่มตามที่มีใน Model (ถ้าต้องการ)
      }
    };
  },
  methods: {
    async createEvent() {
      try {
        await EventsService.post(this.event);
        this.$router.push({ name: "events" }); // สร้างเสร็จแล้วกลับไปหน้ารายการ
      } catch (err) {
        console.log(err);
      }
    }
  }
};
</script>