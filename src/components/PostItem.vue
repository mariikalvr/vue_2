<template>
  <div class="post">
    <div>
      <div>{{post.id}}</div>
      <div><strong>Название:</strong>{{ post.title}}</div>
      <div><strong>Описание:</strong>{{post.body}}</div>
    </div>
    <div class="post__btns">
      <my-button class="btn" @click="$emit('remove',post)">Удалить</my-button>
    </div>
  </div>
</template>

<script>

import MyButton from "@/components/UI/MyButton.vue";

export default {
  components: {MyButton},
  props:{
    post:{
      type: Object,
      required:true,
    }
  }
}
</script>

<style scoped>
.post{
  margin-top: 15px;
  padding: 20px;
  border: 2px solid teal;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>