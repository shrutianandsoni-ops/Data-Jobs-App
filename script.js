alert("JS CONNECTED")
// WAIT until page loads
document.addEventListener("DOMContentLoaded", function () {

    // APPLY BUTTON ALERT
    const applyButtons = document.querySelectorAll(".apply-btn");
    applyButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            alert("Your application has been submitted successfully! ✅");
        });
    });

    // SEARCH FUNCTION
    const searchBtn = document.getElementById("searchBtn");
    const searchInput = document.getElementById("search");

    searchBtn.addEventListener("click", () => {
        const value = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll(".job-card");

        cards.forEach(card => {
            const title = card.querySelector("h2").innerText.toLowerCase();
            const location = card.querySelector("p").innerText.toLowerCase();

            if (title.includes(value) || location.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });

});