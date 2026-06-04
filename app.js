const container = document.getElementById("comments-container");

async function fetchComments() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/comments"
        );

        const comments = await response.json();

        comments.slice(0, 20).forEach(comment => {
            createCard(comment);
        });

    } catch (error) {
        console.error("Error fetching comments:", error);
    }
}

function createCard(comment) {

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h3>${comment.name}</h3>
        <p class="email">${comment.email}</p>
        <p>${comment.body}</p>

        <div class="btn-group">
            <button class="delete-btn">Delete</button>
            <button class="mask-btn">Mask Email</button>
        </div>
    `;

    const emailElement = card.querySelector(".email");

    // Delete Feature
    card.querySelector(".delete-btn")
        .addEventListener("click", async () => {

            try {
                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/comments/${comment.id}`,
                    {
                        method: "DELETE"
                    }
                );

                if (response.ok) {
                    card.remove();
                }
            } catch (error) {
                console.error("Delete failed:", error);
            }
        });

    // Mask Email Feature
    card.querySelector(".mask-btn")
        .addEventListener("click", async () => {

            const username = comment.email.split("@")[0];

            emailElement.textContent =
                `${username}@*******.***`;

            try {
                await fetch(
                    `https://jsonplaceholder.typicode.com/comments/${comment.id}`,
                    {
                        method: "PATCH",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            email: emailElement.textContent
                        })
                    }
                );
            } catch (error) {
                console.error("PATCH failed:", error);
            }
        });

    container.appendChild(card);
}

fetchComments();