const BASE_URL = 'https://jsonplaceholder.typicode.com';
const ENDPOINT = '/users';

const usersContainer = document.querySelector('#users');

fetch(`${BASE_URL}${ENDPOINT}`)
    .then((res) => res.json())
    .then((users) => {
        for (const user of users) {
            const div = document.createElement('div');
            div.classList.add('user');
            const userIdP = document.createElement('p');
            userIdP.innerText = `User ID: ${user?.id}`;
            const userNameP = document.createElement('p');
            userNameP.innerText = `User name: ${user?.name}`;
            const link = document.createElement('a');
            link.href = `./pages/user-detail.html?id=${user?.id}`;
            link.innerText = 'More details';
            link.classList.add('more-details');

            div.append(userIdP, userNameP, link);
            usersContainer.append(div);
        }
    })
    .catch((err) => {
        console.log(err);
        const h2 = document.createElement('h2');
        h2.innerText = err.message;
        document.body.append(h2);
    });
