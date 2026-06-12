const usersContainer =
    document.getElementById(
        "usersContainer"
    );

const searchInput =
    document.getElementById(
        "searchInput"
    );

const sortSelect =
    document.getElementById(
        "sortSelect"
    );

const loading =
    document.getElementById(
        "loading"
    );

let users = [];

async function loadUsers() {

    try {

        const response =
            await fetch(
                "https://jsonplaceholder.typicode.com/users"
            );

        users =
            await response.json();

        renderUsers(users);

    } catch (error) {

        alert(
            "Erro ao carregar usuários."
        );

    }

    loading.style.display =
        "none";

}

function renderUsers(list) {

    usersContainer.innerHTML = "";

    list.forEach(user => {

        const card =
            document.createElement("div");

        card.classList.add(
            "user-card"
        );

        card.innerHTML = `

        <div class="avatar">

        ${user.name
                .charAt(0)}

        </div>

        <h3>
        ${user.name}
        </h3>

        <p>
        ${user.email}
        </p>

        <p>
        ${user.phone}
        </p>

        <span class="company">

        ${user.company.name}

        </span>

        `;

        usersContainer
            .appendChild(card);

    });

}

function filterUsers() {

    const search =
        searchInput.value
            .toLowerCase();

    let filtered =
        users.filter(user =>

            user.name
                .toLowerCase()
                .includes(search)

        );

    if (
        sortSelect.value === "az"
    ) {

        filtered.sort((a, b) =>

            a.name.localeCompare(
                b.name
            ));

    } else {

        filtered.sort((a, b) =>

            b.name.localeCompare(
                a.name
            ));

    }

    renderUsers(filtered);

}

searchInput.addEventListener(
    "input",
    filterUsers
);

sortSelect.addEventListener(
    "change",
    filterUsers
);

loadUsers();