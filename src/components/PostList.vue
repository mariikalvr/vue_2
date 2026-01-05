<template>
  <div v-show="posts.length > 0">
    <h3>Список постов</h3>
    <transition-group name="post-list">
      <post-item
          v-for="post in posts"
          :post="post"
          :key="post.id"
          @remove="$emit('remove', post)"
      />
    </transition-group>
  </div>
  <h2 v-show="posts.length === 0" style="color:red">Список постов пуст</h2>
</template>
<script>
// переиспользуемый объект, который получает данные из вне, поэтому здесь НЕТ списка постов
import PostItem from "@/components/PostItem.vue";

export default {
  components: {PostItem},
// Пропсы - передача постов от родителя к дочернему элементу
  //Пропсы в дочернем элементе менять нельзя, то есть здесь ПРИНИМАЕМ пропсы
props:{
  posts:{
    type: Array,
    required: true
  }
}

}
</script>
<style scoped>
.post-list{
  display: inline-block;
  margin-right: 10px;
}
.post-list-enter-active,
.post-list-leave-active{
  transition: all 0.4s ease;
}
.post-list-enter-from,
.post-list-leave-to{
  opacity: 0;
  transform: translateX(30px);
}
.post-list-move{
  transition: transform 0.4s ease;
}
</style>
