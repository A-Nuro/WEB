<script setup>
import { ref, onMounted } from 'vue';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

const posts = ref([]);
const loading = ref(true);
const error = ref(null);
const newTitle = ref('');
const newBody = ref('');

onMounted(() => {
    fetch(`${API_URL}?_limit=4`)
        .then((response) => {
            if (!response.ok) throw new Error('Ошибка сети');
            return response.json();
        })
        .then((data) => {
            posts.value = data;
            loading.value = false;
        })
        .catch((err) => {
            error.value = err.message;
            loading.value = false;
        });
});

const createPost = () => {
    const postData = {
        title: newTitle.value,
        body: newBody.value,
        userId: 1
    };

    fetch(API_URL, {
        method: 'POST',
        body: JSON.stringify(postData),
        headers: { 'Content-type': 'application/json; charset=UTF-8' },
    })
        .then((response) => response.json())
        .then((createdPost) => {
            posts.value.unshift({
                ...createdPost,
                id: Date.now(),
                isNew: true
            });
            newTitle.value = '';
            newBody.value = '';
        })
        .catch((err) => alert('Ошибка при отправке: ' + err.message));
};
</script>

<template>
    <main>
        <h1>Посты с jsonplaceholder (Vue)</h1>

        <section>
            <h2>Создать новый пост</h2>
            <form @submit.prevent="createPost">
                <p>
                    <label>
                        Название:<br>
                        <input type="text" v-model="newTitle" required>
                    </label>
                </p>
                <p>
                    <label>
                        Текст:<br>
                        <textarea rows="4" v-model="newBody" required></textarea>
                    </label>
                </p>
                <button type="submit">Отправить</button>
            </form>
        </section>

        <section>
            <h2>Лента постов</h2>
            <p v-if="loading">Загрузка...</p>
            <p v-else-if="error">Ошибка: {{ error }}</p>

            <template v-else>
                <article
                    v-for="post in posts"
                    :key="post.id"
                    :class="{ created: post.isNew }"
                >
                    <h3>{{ post.title }}</h3>
                    <p>{{ post.body }}</p>
                </article>
            </template>
        </section>
    </main>
</template>

<style>
body {
    font-family: sans-serif;
    max-width: 600px;
    margin: 20px auto;
    padding: 0 10px;
}
section {
    border: 1px solid #ccc;
    padding: 15px;
    margin-bottom: 20px;
}
article {
    border: 1px solid #000;
    padding: 10px;
    margin-top: 10px;
}
article.created {
    border-color: green;
}
textarea, input[type="text"] {
    width: 100%;
    box-sizing: border-box;
    resize: none;
}
</style>