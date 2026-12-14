
const educationCards = document.querySelectorAll(".education-card");


const educationDetails = [
    {
        title: "Bachelor of Science",
        subtitle: "Artificial Intelligence",
        label: "UNDERGRADUATE · CURRENTLY PURSUING",
        description: "Pursuing a Bachelor's degree in Artificial Intelligence, developing knowledge in programming, computer science, databases and emerging AI technologies.",
        year: "2025 – Present",
        status: "In Progress"
    },
    {
        title: "School Education",
        subtitle: "Adarsh Education Society",
        label: "COMPLETED SCHOOL EDUCATION",
        description: "Completed my secondary and higher secondary education at Adarsh Education Society. These years helped build my academic foundation and prepared me for higher studies.",
        year: "10th · 2023 | 12th · 2025",
        status: "Completed"
    }
];


let previousScrollPosition = 0;

educationCards.forEach((card, index) => {
    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
        previousScrollPosition = window.scrollY;

        const details = educationDetails[index];
        const image = card.querySelector(".education-image img").src;

        document.querySelector(".education-detail-page")?.remove();

        const page = document.createElement("div");
        page.className = "education-detail-page";

        page.innerHTML = `
            <button class="education-back">← Back to Education</button>

            <div class="education-detail-content">
                <div class="education-detail-image">
                    <img src="${image}" alt="${details.title}">
                </div>

                <div class="education-detail-info">
                    <p class="eyebrow">${details.label}</p>
                    <h1>${details.title}<span>.</span></h1>
                    <h3>${details.subtitle}</h3>
                    ${index === 1 ? `
    <div class="academic-journey">
        <p class="journey-heading">ACADEMIC JOURNEY</p>

        <div class="journey-item">
            <div>
                <span>SECONDARY EDUCATION</span>
                <h4>10th Standard</h4>
            </div>
            <strong>2023</strong>
        </div>

        <div class="journey-item">
            <div>
                <span>HIGHER SECONDARY</span>
                <h4>12th Standard</h4>
            </div>
            <strong>2025</strong>
        </div>
    </div>
` : `
    <div class="education-meta">
        <span>${details.year || ""}</span>
        <span>${details.status || "Completed"}</span>
    </div>
`}
                    <p class="education-detail-description">
                        ${details.description}
                    </p>
                </div>
            </div>
        `;

        document.body.appendChild(page);
        const cursor = document.querySelector(".custom-cursor");

if (cursor) {
    document.body.appendChild(cursor);
    cursor.style.display = "block";
    cursor.style.zIndex = "9999999";
}
        document.body.querySelectorAll(":scope > *").forEach(element => {
    if (element !== page && !element.classList.contains("custom-cursor")) {
        element.dataset.oldVisibility = element.style.visibility;
        element.dataset.oldDisplay = element.style.display;
        element.style.display = "none";
    }
});
        document.body.style.overflow = "hidden";

        
page.querySelector(".education-back").addEventListener("click", () => {

    page.classList.add("page-exit");

    setTimeout(() => {
        page.remove();

        document.body.querySelectorAll(":scope > *").forEach(element => {
            if (element !== page) {
                element.style.display = element.dataset.oldDisplay || "";
                delete element.dataset.oldDisplay;
            }
        });

        document.body.style.overflow = "";

        window.scrollTo({
    top: previousScrollPosition,
    behavior: "instant"
});

    }, 450);

});


        window.scrollTo(0, 0);
    });
});
