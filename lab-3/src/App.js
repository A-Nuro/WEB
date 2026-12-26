import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function App() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');

    useEffect(() => {
        fetch(`${API_URL}?_limit=4`)
            .then((response) => {
                if (!response.ok) throw new Error('Ошибка сети');
                return response.json();
            })
            .then((data) => {
                setPosts(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const handleSubmit = (event) => {
        event.preventDefault();

        const newPost = { title, body, userId: 1 };

        fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(newPost),
            headers: { 'Content-type': 'application/json; charset=UTF-8' },
        })
            .then((response) => response.json())
            .then((createdPost) => {
                const postWithFlag = { ...createdPost, id: Date.now(), isNew: true };
                setPosts([postWithFlag, ...posts]);
                setTitle('');
                setBody('');
            })
            .catch((err) => alert('Ошибка при отправке: ' + err.message));
    };

    return (
        <main>
            <h1>Посты с jsonplaceholder (React)</h1>
            <section>
                <h2>Создать новый пост</h2>
                <form onSubmit={handleSubmit}>
                    <p>
                        <label>
                            Название:<br />
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </label>
                    </p>
                    <p>
                        <label>
                            Текст:<br />
                            <textarea
                                rows="4"
                                value={body}
                                onChange={(e) => setBody(e.target.value)}
                                required
                            />
                        </label>
                    </p>
                    <button type="submit">Отправить</button>
                </form>
            </section>

            <section>
                <h2>Лента постов</h2>
                {loading && <p>Загрузка...</p>}
                {error && <p>Ошибка: {error}</p>}
                {!loading && !error && posts.map((post) => (
                    <article key={post.id} className={post.isNew ? 'created' : ''}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                    </article>
                ))}
            </section>
        </main>
    );
}

export default App;