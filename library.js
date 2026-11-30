
const originalPrompt = {
    id: "001",
    category: "Mathematical Understanding",
    title: "Beyond the Teacher's Edition",
    description: "Anticipate student thinking, explore alternative solution strategies, investigate misconceptions and prepare responsive instruction.",
    link: "mathematical-understanding.html"
};

const allPrompts = [originalPrompt, ...prompts];

const container = document.getElementById("prompt-container");
const search = document.getElementById("search");
const category = document.getElementById("category");
const pageTitle = document.getElementById("page-title");
const resultCount = document.getElementById("result-count");

const parameters = new URLSearchParams(window.location.search);
const selectedCategory = parameters.get("category");

if (
    selectedCategory &&
    Array.from(category.options).some(
        option => option.value === selectedCategory
    )
) {
    category.value = selectedCategory;
}

function renderPrompts() {
    const searchTerm = search.value.toLowerCase().trim();
    const selected = category.value;

    pageTitle.textContent =
        selected === "All"
            ? "Explore the Prompt Library"
            : selected;

    const filtered = allPrompts.filter(prompt => {
        const categoryMatch =
            selected === "All" ||
            prompt.category === selected;

        const searchableText = [
            prompt.title,
            prompt.description,
            prompt.category,
            prompt.text || ""
        ].join(" ").toLowerCase();

        return categoryMatch &&
            searchableText.includes(searchTerm);
    });

    container.replaceChildren();

    resultCount.textContent =
        filtered.length + " prompt" +
        (filtered.length === 1 ? "" : "s") +
        " available";

    if (filtered.length === 0) {
        const message = document.createElement("p");
        message.textContent =
            "No matching prompts. Try another search or category.";
        container.appendChild(message);
        return;
    }

    filtered.forEach(prompt => {
        const card = document.createElement("article");
        card.className = "prompt-card";

        const label = document.createElement("div");
        label.className = "prompt-label";
        label.textContent =
            "SUPER PROMPT " + prompt.id +
            " | " + prompt.category;

        const title = document.createElement("h2");
        title.textContent = prompt.title;

        const description = document.createElement("p");
        description.textContent = prompt.description;

        card.append(label, title, description);

        if (prompt.link) {
            const link = document.createElement("a");
            link.href = prompt.link;
            link.className = "action-button";
            link.textContent = "Explore Super Prompt";
            card.appendChild(link);
        } else {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "action-button";
            button.textContent = "Copy Super Prompt";

            const status = document.createElement("p");
            status.className = "copy-status";
            status.setAttribute("role", "status");

            const details = document.createElement("details");
            const summary = document.createElement("summary");
            summary.textContent = "Read Full Super Prompt";

            const textarea = document.createElement("textarea");
            textarea.className = "prompt-text";
            textarea.value = prompt.text;
            textarea.readOnly = true;
            textarea.setAttribute(
                "aria-label",
                prompt.title + " super prompt"
            );

            details.append(summary, textarea);

            button.addEventListener("click", async () => {
                try {
                    await navigator.clipboard.writeText(
                        prompt.text
                    );
                    status.textContent =
                        "Super prompt copied successfully!";
                } catch (error) {
                    details.open = true;
                    textarea.focus();
                    textarea.select();
                    status.textContent =
                        "Press Ctrl+C or Command+C to copy.";
                }
            });

            card.append(button, status, details);
        }

        container.appendChild(card);
    });
}

search.addEventListener("input", renderPrompts);
category.addEventListener("change", renderPrompts);

renderPrompts();
