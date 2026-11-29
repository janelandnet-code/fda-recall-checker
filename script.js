let recalls = [];

async function searchRecalls(event) {
  event.preventDefault();

  const searchTerm = document.querySelector("#search__input").value;
  const recallsEl = document.querySelector(".recalls");
  const titleEl = document.querySelector("#results__title");

  recallsEl.innerHTML = `<div class="spinner"></div>`;
  titleEl.innerHTML = "Searching...";

  try {
    const response = await fetch(
      `https://api.fda.gov/drug/enforcement.json?search=product_description:${searchTerm}&limit=20`,
    );
    const data = await response.json();

    if (!data.results) {
      recalls = [];
      recallsEl.innerHTML = "";
      titleEl.innerHTML = `No recalls found for "${searchTerm}"`;
      return;
    }

    recalls = data.results;
    titleEl.innerHTML = `Showing ${recalls.length} recalls for "${searchTerm}"`;
    document.querySelector("#sort").value = "";
    renderRecalls();
  } catch (error) {
    recallsEl.innerHTML = "";
    titleEl.innerHTML = "Something went wrong. Please try again.";
  }
}

function renderRecalls() {
  const recallsEl = document.querySelector(".recalls");
  recallsEl.innerHTML = recalls.map((recall) => recallHTML(recall)).join("");
}

function recallHTML(recall) {
  return `<div class="recall">
        <p class="recall__class ${recall.classification === "Class I" ? "recall__class--serious" : ""}">${recall.classification}</p>
    <h4 class="recall__product">${recall.product_description}</h4>
    <p><b>Company:</b> ${recall.recalling_firm}</p>
    <p><b>Reason:</b> ${recall.reason_for_recall}</p>
    <p><b>Recall date:</b> ${formatDate(recall.recall_initiation_date)}</p>
    <p><b>Status:</b> ${recall.status}</p>
  </div>`;
}

function formatDate(date) {
  return `${date.slice(4, 6)}/${date.slice(6, 8)}/${date.slice(0, 4)}`;
}

function sortRecalls(event) {
  const sortBy = event.target.value;

  if (sortBy === "A_TO_Z") {
    recalls.sort((a, b) =>
      a.product_description.localeCompare(b.product_description),
    );
  } else if (sortBy === "Z_TO_A") {
    recalls.sort((a, b) =>
      b.product_description.localeCompare(a.product_description),
    );
  } else if (sortBy === "NEWEST") {
    recalls.sort((a, b) => b.recall_initiation_date - a.recall_initiation_date);
  } else if (sortBy === "OLDEST") {
    recalls.sort((a, b) => a.recall_initiation_date - b.recall_initiation_date);
  }
  renderRecalls();
}
