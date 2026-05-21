const username = document.querySelector("#username");
const profile = document.querySelector("#profile");
const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
    getProfile();
});

async function getProfile() {

    const name1 = username.value.trim();

    if (name1 === "") {
        profile.innerHTML = `<p>Please enter a username.</p>`;
        return;
    }

    profile.innerHTML = `<p>Loading...</p>`;

    try {

        const response = await fetch(`https://api.github.com/users/${name1}`);
        const data = await response.json();

        if (data.message === "Not Found") {
            profile.innerHTML = `<p>User not found.</p>`;
            return;
        }

        profile.innerHTML = `
            <img src="${data.avatar_url}" alt="Profile Picture">

            <h2>${data.name || data.login}</h2>

            <p>${data.bio || "No bio available"}</p>

            <div class="stats">
                <div>
                    <strong>${data.followers}</strong>
                    <p>Followers</p>
                </div>

                <div>
                    <strong>${data.following}</strong>
                    <p>Following</p>
                </div>

                <div>
                    <strong>${data.public_repos}</strong>
                    <p>Repos</p>
                </div>
            </div>

            <a href="${data.html_url}" target="_blank">
                View GitHub Profile
            </a>
        `;

    } catch (error) {
        profile.innerHTML = `<p>Something went wrong.</p>`;
        console.log(error);
    }
}