import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Words from '../views/WordList.vue'
import Show from '../views/WordDetail.vue'
import New from '../views/AddWord.vue'
// (Đã xóa WordEdit vì dùng Inline Edit)
import Test from '../views/PracticeFlashcards.vue'

const router = createRouter({
    history: createWebHistory(),
    routes:[
        {
            path:'/',
            name:'Home',
            component: Home
        },

        {
            path:'/words',
            name:'Words',
            component: Words
        },

        {
            path:'/words/new',
            name:'New',
            component: New
        },

        {
            path:'/words/show/:id',
            name:'Show',
            component: Show
        },



        {
            path:'/words/test',
            name:'Test',
            component: Test
        },
        {
            path:'/qa',
            name:'QA',
            component: () => import('../views/QA.vue')
        }
    ]
})

export default router