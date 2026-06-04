
const container = document.getElementById("todo-container");

async function loadTodos() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos"
    );

    const todos = await response.json();

    todos.slice(0, 10).forEach(todo => {

        const card = document.createElement("div");
        card.className = "card";

       card.innerHTML = `
    <h3>${todo.title}</h3>
    <p class="status">
        Status: ${todo.completed ? "Completed" : "Pending"}
    </p>

    <button class="toggle-btn">Toggle Status</button>
    <button class="delete-btn">Delete</button>
`;
        const toggleBtn = card.querySelector(".toggle-btn");
const statusText = card.querySelector(".status");

toggleBtn.addEventListener("click", async () => {

    const newStatus = !todo.completed;

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                completed: newStatus
            })
        }
    );

    if (response.ok) {
        todo.completed = newStatus;

        statusText.textContent =
            `Status: ${newStatus ? "Completed" : "Pending"}`;
    }
});
        const deleteBtn =
            card.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", async () => {

            const res = await fetch(
                `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
                {
                    method: "DELETE"
                }
            );

            if (res.ok) {
                card.remove();
            }
        });

        container.appendChild(card);
    });
}

loadTodos();