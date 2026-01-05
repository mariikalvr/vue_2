<!--vbase для разворота структуры-->
<template>
  <div class="app">
    <form @submit.prevent>
      <h4>Создание поста</h4>
<!--      Забираем поле из объекта post-->
      <!-- Духсторонне связывание можно реализовать с помощью директивы v-model -->
      <my-input v-model="post.title"
             placeholder="Название поста"/>
      <my-input v-bind:value="post.body"
             @input="post.body = $event.target.value"
             placeholder="Описание поста"/>
<!-- Слушатель события по нажатию для выполнения функции createPost-->
      <my-button class="btn" style="margin-top: 15px;" @click="createPost">Создать</my-button>
    </form>
  </div>
</template>
<script>
import MyButton from "@/components/UI/MyButton.vue";

export default {
  components: { MyButton},
  data(){
    return{
      post: {
        title: '',
        body: '',
      }
    }
  },

  methods: {
    createPost(){
      this.post.id = Date.now();
      // Добавление поста из дочернего элемента в родитель
      //Для этого генерируем событие на которое родитель сможет подписаться
      //С помощью emit происходит генерация события, которое принимает название события (create), а затем аргументы которые будут попадать в соответствующую функцию после того, как на него подпишется родительский компонент
      this.$emit('create', this.post)
      this.post = {
        title: '',
        body: '',
      }
    }
  }

}
</script>
<style scoped>

form{
  display: flex;
  flex-direction: column;
}
</style>