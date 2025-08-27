const BASE_URL = 'https://jsonplaceholder.typicode.com';
const params = new URLSearchParams(window.location.search);

const postId = params.get('postId');

const POST_ENDPOINT = `${BASE_URL}/posts/${postId}`;
const COMMENTS_ENDPOINT = `${POST_ENDPOINT}/comments`;

const postContainer = document.querySelector('#post');

fetch(POST_ENDPOINT)
    .then((res) => res.json())
    .then((post) => {
        const h2 = document.createElement('h2');
        h2.innerText = 'Information about post';
        const userIdP = document.createElement('p');
        userIdP.innerText = `User ID: ${post.userId}`;
        const postIdP = document.createElement('p');
        postIdP.innerText = `Post ID: ${post.id}`;
        const titleP = document.createElement('p');
        titleP.innerText = `Title: ${post.title}`;
        const bodyP = document.createElement('p');
        bodyP.innerText = `Body: ${post.body}`;
        const commentsContainer = document.createElement('div');
        commentsContainer.classList.add('comments');
        postContainer.append(h2, userIdP, postIdP, titleP, bodyP, commentsContainer);

        fetch(COMMENTS_ENDPOINT)
            .then((res) => res.json())
            .then((comments) => {
                for (const comment of comments) {
                    const commentDiv = document.createElement('div');
                    commentDiv.classList.add('comment');
                    const commentIdP = document.createElement('p');
                    commentIdP.innerText = `Comment ID: ${comment.id}`;
                    const commentNameP = document.createElement('p');
                    commentNameP.innerText = `Comment Name: ${comment.name}`;
                    const commentEmailP = document.createElement('p');
                    commentEmailP.innerText = `Email: ${comment.email}`;
                    const commentBodyP = document.createElement('p');
                    commentBodyP.innerText = `Body: ${comment.body}`;

                    commentDiv.append(commentIdP, commentNameP, commentEmailP, commentBodyP);

                    commentsContainer.append(commentDiv);
                }
            })
            .catch((err) => {
                console.error(err);
                const h2 = document.createElement('h2');
                h2.innerText = err.message;
            })

    })
    .catch((err) => {
        console.error(err);
        const h2 = document.createElement('h2');
        h2.innerText = err.message;
        document.body.append(h2);
    });
