const BASE_URL = 'https://jsonplaceholder.typicode.com';
const params = new URLSearchParams(window.location.search);

const id = params.get('id');

const USER_ENDPOINT = `/users/${id}`;
const POST_ENDPOINT = `/users/${id}/posts`;

const userInfo = document.querySelector('#user');

fetch(`${BASE_URL}${USER_ENDPOINT}`)
    .then((res) => res.json())
    .then((user) => {
        const h2 = document.createElement('h2');
        h2.innerText = 'Information about user';
        const userIdP = document.createElement('p');
        userIdP.innerText = `User ID: ${user.id}`;
        const nameP = document.createElement('p');
        nameP.innerText = `Name: ${user.name}`;
        const userNameP = document.createElement('p');
        userNameP.innerText = `User Name: ${user.username}`;
        const emailP = document.createElement('p');
        emailP.innerText = `Email: ${user.email}`;
        const addressP = document.createElement('p');
        addressP.innerText = `Street: ${user.address.street}, Suite: ${user.address.suite}, City: ${user.address.city}, Zipcode: ${user.address.zipcode}, Geo: lat: ${user.address.geo.lat}, lng: ${user.address.geo.lng}`;
        const phoneP = document.createElement('p');
        phoneP.innerText = `Phone: ${user.phone}`;
        const website = document.createElement('a');
        website.href = user.website;
        website.innerText = user.website;
        const company = document.createElement('p');
        company.innerText = `Company name: ${user.company.name}, Catch phrase: ${user.company.catchPhrase}, BS: ${user.company.bs}`;

        userInfo.append(h2, userIdP, nameP, userNameP, emailP, addressP, phoneP, website, company);

        const userPostsButton = document.createElement('button');
        userPostsButton.innerText = 'Post of current user';
        userPostsButton.classList.add('fetch-posts');
        const postsContainer = document.createElement('div');
        postsContainer.classList.add('posts-container');
        userPostsButton.addEventListener('click', () => {
            fetch(`${BASE_URL}${POST_ENDPOINT}`)
                .then((res) => res.json())
                .then((posts) => {
                    postsContainer.innerHTML = '';
                    for (const {title, id} of posts) {
                        const postDiv = document.createElement('div');
                        postDiv.classList.add('post');
                        const h3 = document.createElement('h3');
                        h3.innerText = title;
                        const link = document.createElement('a');
                        link.href = `./post-detail.html?postId=${id}`;
                        link.innerText = 'More details';
                        link.classList.add('more-details');
                        postDiv.append(h3, link);
                        postsContainer.appendChild(postDiv);
                    }
                })
        });

        userInfo.append(userPostsButton, postsContainer);
    })
    .catch((err) => {
        console.error(err);
        const h2 = document.createElement('h2');
        h2.innerText = err.message;
        document.body.append(h2);
    });
