const url = "https://opensheet.elk.sh/1PC57PrlQnDuKwRx2-171FtUuDNOGfcoGtseNao4elUY/Sheet1";

let medicines = [];

// Load data
fetchData();

function fetchData() {
    fetch(url)
        .then(res => res.json())
        .then(data => {
            medicines = data;
            filterAndDisplay();
        })
        .catch(() => {
            document.getElementById("cards").innerHTML =
                "<h2>Unable to load data.</h2>";
        });
}

function display(data) {

    let html = "";

    data.forEach(row => {

        const medicineEnglishName = row["Medicine English Name"] || "";
        const medicineBanglaName = row["Medicine Bangla Name"] || "";
        const genericName = row["Generic name"] || "";
        const dosageType = row["Type"] || "";
        const companyName = row["Company Name"] || "";
        const expireDate = row["Expire Date"] || "";
        const expiresIn = row["Expires In"] || "";
        const price = row["Price"] || "";
        const category = row["Category"] || "";
        const dose = row["Dose"] || "";
        const description = row["Description"] || "";

        html += `
        <div class="card">

            <div class="name">${medicineEnglishName}</div>

            <div class="bn">${medicineBanglaName}</div>

            <div class="generic">${genericName}</div>

            <hr>

            <div class="info">
                <b>💊 Dosage Type</b>
                <span>${dosageType}</span>
            </div>

            <div class="info">
                <b>🏭 Company</b>
                <span>${companyName}</span>
            </div>

            <div class="info">
                <b>📅 Expire Date</b>
                <span>${expireDate}</span>
            </div>

            <div class="info">
                <b>⏳ Expires In</b>
                <span>${expiresIn}</span>
            </div>

            <div class="info">
                <b>💰 Price</b>
                <span>৳ ${price}</span>
            </div>

            <div class="info">
                <b>🏷️ Category</b>
                <span class="badge">${category}</span>
            </div>

            <div class="section">💊 Dose</div>

            <div class="text">${dose}</div>

            <div class="section">🩺 Description</div>

            <div class="text">${description}</div>

            <button>Add to Cart</button>

        </div>
        `;
    });

    const cards = document.getElementById("cards");
    cards.classList.remove("loading");
    cards.innerHTML = html;
}

// Search Function
function filterAndDisplay() {

    const searchBox = document.getElementById("search");

    if (!searchBox) return;

    const q = searchBox.value.trim().toLowerCase();

    if (q === "") {
        display(medicines);
        return;
    }

    const filtered = medicines.filter(row => {

        const medicineEnglishName = (row["Medicine English Name"] || "").toLowerCase();
        const medicineBanglaName = (row["Medicine Bangla Name"] || "").toLowerCase();
        const genericName = (row["Generic name"] || "").toLowerCase();
        const description = (row["Description"] || "").toLowerCase();
        const companyName = (row["Company Name"] || "").toLowerCase();

        return (
            medicineEnglishName.includes(q) ||
            medicineBanglaName.includes(q) ||
            genericName.includes(q) ||
            description.includes(q) ||
            companyName.includes(q)
        );

    });

    display(filtered);
}

// Wait until HTML is loaded
window.addEventListener("DOMContentLoaded", () => {

    document.getElementById("search").addEventListener("input", filterAndDisplay);

});

// Auto Refresh Every 3 Seconds
setInterval(fetchData, 3000);
