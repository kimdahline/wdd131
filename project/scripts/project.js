const STORAGE_KEY = "entebbeMarriottSavedItems";
const INQUIRIES_STORAGE_KEY = "entebbeMarriottInquiries";

const catalogItems = [
    {
        id: "deluxe-room",
        title: "Deluxe Guest Room",
        category: "Rooms",
        highlight: "Workspace & garden or lake view",
        description: "Comfortable room layout tailored for business travelers and short Entebbe stays with seating and Wi-Fi.",
        image: "images/hotel-room.webp",
        alt: "Deluxe hotel room with bed, desk area, and warm lighting"
    },
    {
        id: "executive-suite",
        title: "Executive Suite",
        category: "Rooms",
        highlight: "Separate living area & lounge access",
        description: "Spacious suite option offering extra room to relax or hold small meetings during extended visits.",
        image: "images/hotel-suite.webp",
        alt: "Spacious hotel suite with lounge seating and large window"
    },
    {
        id: "all-day-dining",
        title: "All-Day Restaurant & Grill",
        category: "Dining",
        highlight: "Breakfast, local favorites & international plates",
        description: "Casual dining venue serving morning meals, grilled dishes, and refreshment options throughout the day.",
        image: "images/hotel-dining.webp",
        alt: "Dining room table setting with plated meals and glassware"
    },
    {
        id: "lounge-cafe",
        title: "Lobby Lounge & Coffee Bar",
        category: "Dining",
        highlight: "Light bites, coffee & evening refreshments",
        description: "Relaxed gathering space ideal for informal catch-ups, afternoon breaks, or waiting between plans.",
        image: "images/hotel-lounge.webp",
        alt: "Lounge seating area with coffee table and warm lighting"
    },
    {
        id: "outdoor-pool",
        title: "Outdoor Swimming Pool & Deck",
        category: "Wellness",
        highlight: "Sun deck & leisure relaxation",
        description: "Outdoor pool area where guests can unwind under the sun after travel or daytime outings.",
        image: "images/hotel-pool-outdoor.webp",
        alt: "Outdoor swimming pool surrounded by lounge chairs and greenery"
    },
    {
        id: "fitness-center",
        title: "Fitness & Wellness Area",
        category: "Wellness",
        highlight: "Cardio, strength equipment & daily routines",
        description: "Equipped workout space supporting consistent exercise habits while away from home.",
        image: "images/hotel-gym.webp",
        alt: "Fitness room with treadmills, weights, and bright interior"
    }
];

function initNavigation() {
    const menuButton = document.querySelector("#menu");
    const headerNav = document.querySelector("header nav");

    if (!menuButton || !headerNav) {
        return;
    }

    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.classList.toggle("open");
        headerNav.classList.toggle("open", isOpen);
        menuButton.setAttribute("aria-expanded", `${isOpen}`);
    });
}

function getSavedIds() {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) {
        return [];
    }

    try {
        const parsed = JSON.parse(rawData);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveIds(ids) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

function toggleSavedItem(itemId) {
    const currentIds = getSavedIds();
    const exists = currentIds.includes(itemId);

    const updatedIds = exists
        ? currentIds.filter((id) => id !== itemId)
        : [...currentIds, itemId];

    saveIds(updatedIds);
    return updatedIds;
}

function renderSavedList(savedIds) {
    const savedListEl = document.querySelector("#saved-list");
    const savedSummaryEl = document.querySelector("#saved-summary");

    if (!savedListEl || !savedSummaryEl) {
        return;
    }

    const savedItems = catalogItems.filter((item) => savedIds.includes(item.id));

    if (savedItems.length === 0) {
        savedSummaryEl.textContent = `No items saved yet.`;
        savedListEl.innerHTML = ``;
        return;
    }

    const itemWord = savedItems.length === 1 ? `item` : `items`;
    savedSummaryEl.textContent = `You have ${savedItems.length} ${itemWord} saved in your stay plan.`;

    savedListEl.innerHTML = savedItems
        .map(
            (item) => `
            <li class="saved-item">
                <span><strong>${item.title}</strong> (${item.category})</span>
                <button type="button" class="remove-item-btn" data-id="${item.id}" aria-label="Remove ${item.title} from saved stay plan">Remove</button>
            </li>
        `
        )
        .join(``);
}

function renderCatalog(selectedCategory = "all") {
    const catalogGridEl = document.querySelector("#catalog-grid");
    const resultsCountEl = document.querySelector("#results-count");

    if (!catalogGridEl || !resultsCountEl) {
        return;
    }

    const filteredItems =
        selectedCategory === "all"
            ? catalogItems
            : catalogItems.filter((item) => item.category === selectedCategory);

    const savedIds = getSavedIds();

    resultsCountEl.textContent =
        selectedCategory === "all"
            ? `Showing all ${filteredItems.length} items`
            : `Showing ${filteredItems.length} in ${selectedCategory}`;

    catalogGridEl.innerHTML = filteredItems
        .map((item) => {
            const isSaved = savedIds.includes(item.id);
            const buttonLabel = isSaved ? `Saved in Stay Plan` : `Save to Stay Plan`;
            const buttonClass = isSaved ? `save-btn saved` : `save-btn`;

            return `
                <article class="offer-card">
                    <img
                        src="${item.image}"
                        alt="${item.alt}"
                        width="600"
                        height="400"
                        loading="lazy"
                    >
                    <div class="offer-content">
                        <div>
                            <span class="offer-tag">${item.category}</span>
                            <h3>${item.title}</h3>
                            <p class="offer-meta">${item.highlight}</p>
                            <p>${item.description}</p>
                        </div>
                        <button type="button" class="${buttonClass}" data-id="${item.id}" aria-pressed="${isSaved}">
                            ${buttonLabel}
                        </button>
                    </div>
                </article>
            `;
        })
        .join(``);
}

function initRoomsPage() {
    const catalogGridEl = document.querySelector("#catalog-grid");
    const savedListEl = document.querySelector("#saved-list");
    const clearSavedBtn = document.querySelector("#clear-saved-btn");
    const filterButtons = document.querySelectorAll(".filter-btn");

    if (!catalogGridEl) {
        return;
    }

    let currentCategory = "all";
    renderCatalog(currentCategory);
    renderSavedList(getSavedIds());

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            currentCategory = button.dataset.category || "all";

            filterButtons.forEach((btn) => {
                btn.classList.toggle("active", btn === button);
            });

            renderCatalog(currentCategory);
        });
    });

    catalogGridEl.addEventListener("click", (event) => {
        const saveBtn = event.target.closest(".save-btn");
        if (!saveBtn) {
            return;
        }

        const itemId = saveBtn.dataset.id;
        if (!itemId) {
            return;
        }

        const updatedIds = toggleSavedItem(itemId);
        renderCatalog(currentCategory);
        renderSavedList(updatedIds);
    });

    if (savedListEl) {
        savedListEl.addEventListener("click", (event) => {
            const removeBtn = event.target.closest(".remove-item-btn");
            if (!removeBtn) {
                return;
            }

            const itemId = removeBtn.dataset.id;
            if (!itemId) {
                return;
            }

            const updatedIds = toggleSavedItem(itemId);
            renderCatalog(currentCategory);
            renderSavedList(updatedIds);
        });
    }

    if (clearSavedBtn) {
        clearSavedBtn.addEventListener("click", () => {
            saveIds([]);
            renderCatalog(currentCategory);
            renderSavedList([]);
        });
    }
}

function getStoredInquiries() {
    const rawData = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!rawData) {
        return [];
    }

    try {
        const parsed = JSON.parse(rawData);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveInquiry(inquiry) {
    const existing = getStoredInquiries();
    const updated = [...existing, inquiry];
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
    return updated;
}

function initInquiryForm() {
    const formEl = document.querySelector("#visitor-form");
    const feedbackEl = document.querySelector("#form-feedback");

    if (!formEl || !feedbackEl) {
        return;
    }

    const submitButton = formEl.querySelector(".submit-btn");
    if (!submitButton) {
        return;
    }

    formEl.addEventListener("keydown", (event) => {
        if (
            event.key === "Enter" &&
            event.target instanceof HTMLInputElement &&
            event.target.type !== "radio"
        ) {
            event.preventDefault();
            submitButton.click();
        }
    });

    submitButton.addEventListener("click", () => {
        if (!formEl.checkValidity()) {
            formEl.reportValidity();
            return;
        }

        const formData = new FormData(formEl);
        const inquiryRecord = {
            name: `${formData.get("visitorName") || ``}`.trim(),
            email: `${formData.get("visitorEmail") || ``}`.trim(),
            visitDate: `${formData.get("visitDate") || ``}`.trim(),
            topic: `${formData.get("inquiryTopic") || ``}`.trim(),
            contactMethod: `${formData.get("contactMethod") || `Email`}`.trim(),
            message: `${formData.get("visitorMessage") || ``}`.trim(),
            submittedAt: new Date().toISOString()
        };

        const allInquiries = saveInquiry(inquiryRecord);
        const dateDisplay = inquiryRecord.visitDate ? inquiryRecord.visitDate : `Not specified`;

        const feedbackCard = document.createElement("div");
        feedbackCard.className = "feedback-card";

        const feedbackHeading = document.createElement("h3");
        feedbackHeading.textContent = "Visitor Inquiry Recorded";

        const thankYou = document.createElement("p");
        thankYou.textContent = `Thank you, ${inquiryRecord.name}. Your inquiry regarding ${inquiryRecord.topic} has been saved locally (total saved inquiries: ${allInquiries.length}).`;

        const contactSummary = document.createElement("p");
        contactSummary.textContent = `Preferred Contact: ${inquiryRecord.contactMethod} (${inquiryRecord.email}) · Estimated Visit Date: ${dateDisplay}`;

        feedbackCard.append(feedbackHeading, thankYou, contactSummary);
        feedbackEl.replaceChildren(feedbackCard);

        formEl.reset();
    });
}

function initApp() {
    initNavigation();
    initRoomsPage();
    initInquiryForm();
}

initApp();
