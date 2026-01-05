import { createApp } from 'vue'
import App from './App.vue'
import components from '@/components/UI';
const app = createApp(App)
//экземпляр приложения закидываем в переменную app
components.forEach(component => {
    app.component(component.name, component)
    //закидываем компоненты в app – это глобальная регистрация компонентов
})
app.mount('#app');
