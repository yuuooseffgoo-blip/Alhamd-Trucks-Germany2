let trucks = JSON.parse(localStorage.getItem('alhamdTrucks')) || [
    {
        name: "مرسيدس أكتروس 1848 GigaSpace",
        year: 2021,
        km: "295,000 كم",
        power: "480 حصان - Euro 6",
        price: "72,500 يورو",
        img: "https://unsplash.com"
    },
    {
        name: "مان TGX 18.510 GX",
        year: 2022,
        km: "210,000 كم",
        power: "510 حصان - ريتاردر",
        price: "76,000 يورو",
        img: "https://unsplash.com"
    },
    {
        name: "سكانيا R450 Highline",
        year: 2020,
        km: "380,000 كم",
        power: "450 حصان - Euro 6",
        price: "64,000 يورو",
        img: "https://unsplash.com"
    }
];

function renderTrucks(data = trucks) {
    const grid = document.getElementById('trucksGrid');
    grid.innerHTML = data.map((t) => `
        <div class="card">
            <div>
                <div class="card-img-wrap">
                    <img src="${t.img || 'https://unsplash.com'}" alt="${t.name}">
                    <span class="year-tag">${t.year}</span>
                </div>
                <div class="card-body">
                    <div class="card-title">${t.name}</div>
                    <ul class="specs">
                        <li>🛣️ العداد: <strong>${t.km}</strong></li>
                        <li>⚙️ المحرك: <strong>${t.power}</strong></li>
                    </ul>
                </div>
            </div>
            <div class="card-footer">
                <span class="price">${t.price}</span>
                <a href="#order" class="btn-book">احجز الآن</a>
            </div>
        </div>
    `).join('');
}

function filterTrucks() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    const filtered = trucks.filter(t => t.name.toLowerCase().includes(q) || t.year.toString().includes(q));
    renderTrucks(filtered);
}

function toggleAdmin() {
    const adminSec = document.getElementById('admin');
    if (adminSec.style.display === 'none' || adminSec.style.display === '') {
        const pass = prompt("أدخل كلمة مرور إدارة شركة الحمد (1234):");
        if (pass === "1234") {
            adminSec.style.display = 'block';
        } else {
            alert("كلمة المرور غير صحيحة!");
        }
    } else {
        adminSec.style.display = 'none';
    }
}

document.getElementById('addTruckForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const newTruck = {
        name: document.getElementById('tName').value,
        year: document.getElementById('tYear').value,
        km: document.getElementById('tKm').value,
        power: document.getElementById('tPower').value,
        price: document.getElementById('tPrice').value,
        img: document.getElementById('tImg').value
    };
    trucks.unshift(newTruck);
    localStorage.setItem('alhamdTrucks', JSON.stringify(trucks));
    renderTrucks();
    this.reset();
    alert("تمت إضافة الشاحنة لمعرض شركة الحمد بنجاح!");
});

function submitOrder(e) {
    e.preventDefault();
    const brand = document.getElementById('oBrand').value;
    const axle = document.getElementById('oAxle').value;
    const name = document.getElementById('oName').value;
    const phone = document.getElementById('oPhone').value;
    const notes = document.getElementById('oNotes').value;
    
    const msg = `مرحباً شركة الحمد، لدي طلب استيراد شاحنة:%0A- الاسم: ${name}%0A- الهاتف: ${phone}%0A- الماركة: ${brand}%0A- الجر: ${axle}%0A- ملاحظات: ${notes}`;
    window.open(`https://wa.me{msg}`, '_blank');
}

renderTrucks();
