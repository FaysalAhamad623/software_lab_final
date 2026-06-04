const container = document.getElementById("todo-container");

async function loadTodos() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos"
    );

    const todos = await response.json();

    todos.slice(0,10).forEach(todo => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${todo.title}</h3>
            <p class="status">
                Status: ${todo.completed ? "Completed" : "Pending"}
            </p>

            <button class="delete-btn">
                Delete
            </button>
        `;

        const deleteBtn =
            card.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", async () => {

            const res = await fetch(
                `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
                {
                    method:"DELETE"
                }
            );

            if(res.ok){
                card.remove();
            }
        });

        container.appendChild(card);
    });
}

loadTodos();