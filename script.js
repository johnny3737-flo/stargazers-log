async function loadStarredRepositories() {
  const list = document.querySelector("#starred");
  const status = document.querySelector("#starred-status");

  if (!list || !status) {
    return;
  }

  try {
    const response = await fetch("events.json");

    if (!response.ok) {
      throw new Error(`Unable to load starred repositories (${response.status}).`);
    }

    const events = await response.json();

    if (!Array.isArray(events)) {
      throw new Error("The starred repositories data is invalid.");
    }

    list.replaceChildren();

    if (events.length === 0) {
      status.textContent = "No starred repositories found.";
      return;
    }

    events.forEach((event) => {
      if (
        !event ||
        typeof event.name !== "string" ||
        typeof event.starred !== "string"
      ) {
        throw new Error("The starred repositories data is invalid.");
      }

      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });

    status.textContent = `${events.length} starred repositories loaded.`;
  } catch (error) {
    list.replaceChildren();
    status.textContent = "Unable to load starred repositories.";
    console.error(error);
  }
}

loadStarredRepositories();
