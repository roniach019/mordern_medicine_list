const url="https://opensheet.elk.sh/1PC57PrlQnDuKwRx2-171FtUuDNOGfcoGtseNao4elUY/Sheet1";

let medicines=[];

fetch(url)
.then(res=>res.json())
.then(data=>{
    medicines=data;
    display(data);
})
.catch(()=>{
    document.getElementById("cards").innerHTML="<h2>Unable to load data.</h2>";
});

function display(data){

    let html="";

    data.forEach(row=>{
        
        const medicineEnglishName = row["Medicine English Name"];
        const medicineBanglaName = row["Medicine Bangla Name"];
        const genericName = row["Generic name"];
        const dosageType = row["Type"];
        const companyName = row["Company Name"];
        const expireDate = row["Expire Date"];
        const expiresIn = row["Expires In"];
        const price = row["Price"];
        const category = row["Category"];
        const dose = row["Dose"];
        const Description = row["Description"];

        html+=`

        <div class="card">
        
            <div class="name">${medicineEnglishName}</div>

            <div class="bn">${medicineBanglaName}</div>

            <div class="generic"> ${genericName} </div>

            <hr>

            <div class="info">
                <b>💊 Dosage Type</b>
                <span>${dosageType}</span>
            </div>

            <div class="info">
                <b>🏭 Company </b>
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

            <div class="text">
                ${dose}
            </div>

            <div class="section">🩺 Description</div>

            <div class="text">
                ${Description}
            </div>

        </div>

        `;

    });

    document.getElementById("cards").classList.remove("loading");
    document.getElementById("cards").innerHTML=html;

}

document.getElementById("search").addEventListener("keyup",function(){

    const q=this.value.toLowerCase();

    const filtered=medicines.filter(r=>{

        return JSON.stringify(r).toLowerCase().includes(q);

    });

    display(filtered);

});

setInterval(()=>{

fetch(url)
.then(r=>r.json())
.then(d=>{
    medicines=d;
    display(d);
});

},3000);