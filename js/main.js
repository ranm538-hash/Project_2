const themeBtn = document.querySelector("#themeBtn");
const recipeList = document.querySelector("#recipeList");
const savedCount = document.querySelector("#savedCount");
let saved = 0;

//switch between Bootstrap light and dark modes.
if (themeBtn) {
    themeBtn.addEventListener("click",() => {
        const root= document.documentElement;
        const goDark = root.getAttribute("data-bs-theme") !=="dark";
        root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
        themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
        themeBtn.setAttribute("aria-pressed", goDark);
    });
}

//turn one recipe object into card and dialog HTML
function cardHTML(r) {
    const fullRecipeLink = r.id === 7
    ?`<a href="detail.html" class="btn-solid theme-primary">View Full Recipe</a>` 
    :"";

    return `<div class="col-12 md:col-6 lg:col-4">
    <article class="card h-100 recipe-card">
    <img src="${r.image}" class="w-100" alt="${r.imageAlt}">
    <div class="card-body">
        <p class="recipe-category">${r.category}</p>
        <h3 class="card-title">${r.title}</h3>
        <p class="card-text">${r.description}</p>
        <p>${r.note}</p>
        <div class="card-actions">
        <button type="button" class="btn-subtle theme-secondary"
            data-bs-toggle="dialog" data-bs-target="#recipeDialog${r.id}">Details</button>
        <button type="button" class="btn-solid theme-primary save-btn"
            data-id="${r.id}" aria-pressed="false">Save</button>
    </div>
   </div>
</article>

    <dialog class="dialog" id="recipeDialog${r.id}" aria-labelledby="recipeDialogTitle${r.id}">
        <h2 id="recipeDialogTitle${r.id}">${r.title}</h2>
        <p class="recipe-category">${r.category}</p>
        <p>${r.description}</p>
        <p>${r.note}</p>
        <div class="dialog-actions">
        ${fullRecipeLink}
        <button type="button" class="btn-subtle theme-secondary"
            data-bs-dismiss="dialog">Close</button>
        </div>
    </dialog>
    </div>`;
}

//draw all recipe cards from the data array
function renderRecipes(list) {
    recipeList.innerHTML = list.map(cardHTML).join("");
}

if (recipeList) {
    renderRecipes(recipes);

    recipeList.addEventListener("click", event => {
        const btn = event.target.closest(".save-btn");
        if (!btn) return;

        const isSaved = btn.classList.toggle("is-saved");
        btn.textContent = isSaved ? "Saved" : "Save";
        btn.setAttribute("aria-pressed", isSaved);
        saved = isSaved ? saved + 1 : saved -1;
        savedCount.textContent = saved;
    });
}

const readMoreBtn = document.querySelector("#readMoreBtn");
const extraText = document.querySelector("#extraText");


//show or hide the second part of the detail description.
if (readMoreBtn && extraText) {
    readMoreBtn.addEventListener("click", () => {
        const isHidden = extraText.classList.toggle("d-none");
        readMoreBtn.textContent = isHidden ? "Read more" : " Show less";
        readMoreBtn.setAttribute("aria-expanded", !isHidden);
    });
}

const ratingValue = document.querySelector("#ratingValue");
const ratingDown = document.querySelector("#ratingDown");
const ratingUp = document.querySelector("#ratingUp");
let rating = 3;

// lower the rating by one, down to one.
if (ratingDown && ratingValue) {
    ratingDown.addEventListener("click", () => {
        if (rating > 1) {
            rating = rating -1;
            ratingValue.textContent = rating;
        }
    });
}

// rise the rating by one, up to five
if (ratingUp && ratingValue) {
    ratingUp.addEventListener("click", () => {
        if (rating < 5) {
            rating = rating + 1;
            ratingValue.textContent = rating;
        }
    });
}

const contactForm = document.querySelector("#contactForm");
const confirmBox = document.querySelector("#confirmBox");
const firstName = document.querySelector("#firstName");
const message = document.querySelector("#message");
const messageCount = document.querySelector("#messageCount");

//update the character count as the user edits the message
if (message && messageCount) {
    message.addEventListener("input", () => {
        messageCount.textContent =`${message.value.length} characters`;
    });
}

//show confirmation and reset the form after a valid submission
if (contactForm && confirmBox && firstName) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();
        confirmBox.textContent= `Thanks, ${firstName.value}! Your message has been received.`;
        confirmBox.classList.remove("d-none");
        contactForm.reset();

        if (messageCount) {
            messageCount.textContent = "0 characters";
        }
    });
}

