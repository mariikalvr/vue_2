<template>
  <div class="app">
    <h1>Страница с постами</h1>
    <my-input
        class="input"
      v-model="searchQuery"
      placeholder="Поиск..."
    />
    <div class="app__btns">
      <my-button class="btn"
                 @click="showDialog">Создать пост</my-button>
      <my-select
          v-model="selectedSort"
          :options="sortOptions"/>

    </div>
<!--    <my-button style="margin-right: 15px" class="btn" @click="fetchPosts">Получить посты</my-button>-->

    <my-dialog v-model:show="dialogVisible">
      <post-form @create="createPost"/>
    </my-dialog>
<!--    3.Добавление компонентов-->
<!--    Здесь родитель подписался на событие и принимает посты из дочернего элемента-->

<!--Связывание с PostList то есть posts передаются в PostList (массив который ниже)-->
<!--    Короткая запись :posts-->
    <post-list v-bind:posts="sortedAndSearchedPosts"
                @remove="removePost"
               v-if="!isPostLoading"
    />
    <div style="margin-top: 15px" v-else>Идет загрузка ...</div>
    <div class="page__wrapper">
      <div v-for="pageNumber in totalPages"
           :key="pageNumber"
           class="page"
           :class="{'current-page': page === pageNumber}"
           @click="changePage(pageNumber)"
      >{{pageNumber}}</div>
    </div>
  </div>
</template>
<script>
import PostForm from "@/components/PostForm.vue";
import PostList from "@/components/PostList.vue";
import MyButton from "@/components/UI/MyButton.vue";
import axios from "axios";
import MySelect from "@/components/UI/MySelect.vue"; //1. Импорт компонентов
export default{
  components:{
    MySelect,
    MyButton,
    PostList,PostForm //2. Регистрация компонентов
  },
  data(){
    return {

      posts: [
        // {id:1, title: 'Заголовок поста 1', body: 'Описание поста 1'},
        // {id:2, title: 'Заголовок поста 2', body: 'Описание поста 2'},
        // {id:3, title: 'Заголовок поста 3', body: 'Описание поста 3'},
      ],
      dialogVisible: false,
      isPostLoading: false,
      selectedSort:'',
      page: 1,
      limit: 10,
      totalPages: 0,
      searchQuery:'',
      sortOptions: [
        {value: 'title', name: 'По названию'},
        {value: 'body', name: 'По описанию'},
      ]
    }
  },
  methods:{
    //Добавление поста, которого получили от ребенка PostForm в массив
    createPost(post){
      this.posts.push(post);
      this.dialogVisible = false;

    },
    removePost(post) {
      this.posts = this.posts.filter(p=>p.id !== post.id)
    },
    showDialog(){
      this.dialogVisible = true;
    },
    changePage(pageNumber){
      this.page = pageNumber
      // this.fetchPosts()
    },
    async fetchPosts() {
      this.isPostLoading = true;
      try{
        setTimeout(async ()=>{
          const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
            params:{
              _page: this.page,
              _limit: this.limit
          }});
          this.totalPages = Math.ceil(response.headers['x-total-count'] / this.limit)
          this.posts = response.data;
          this.isPostLoading = false;
        },200)
      } catch(e){
        alert('Ошибка')
      }
    },

  },
  mounted() {
    this.fetchPosts();
  },
  watch:{
    page(){
      this.fetchPosts()
    }
    // selectedSort(newValue){
    //   this.posts.sort((post1,post2) => {
    //     return post1[this.selectedSort]?.localeCompare(post2[this.selectedSort])
    //   })
    // }
  },
  computed:{
    sortedPosts(){
      return[...this.posts].sort((post1,post2) => post1[this.selectedSort]?.localeCompare(post2[this.selectedSort]))
    },
    sortedAndSearchedPosts(){
      return this.sortedPosts.filter(post => post.title.toLowerCase().includes(this.searchQuery.toLowerCase()))
    },

  },
}
</script>
<style>//scoped значит что стили будут применены только к этому компоненту
*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.app{
  padding: 15px;
}
.app__btns{
  display: flex;
  justify-content: space-between;
}
.page__wrapper{
  display: flex;
  margin-top: 15px;
}
.page{
  border: 1px solid black;
  padding: 10px;
  margin-right: 5px;
}
.current-page{
  border: 2px solid teal;
}
</style>
