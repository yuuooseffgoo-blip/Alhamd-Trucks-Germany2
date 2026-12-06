window.t = 0;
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

let orders = JSON.parse(localStorage.getItem('alhamdOrders')) || [];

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
                <button onclick="selectTruck('${t.name} (${t.year})')" class="btn-book" style="border:none; cursor:pointer;">احجز الآن</button>
            </div>
        </div>
    `).join('');
}

function selectTruck(truckName) {
    document.getElementById('oNotes').value = `طلب حجز الشاحنة: ${truckName}`;
    document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
}

function renderOrders() {
    document.getElementById('ordersCount').innerText = orders.length;
    const list = document.getElementById('ordersList');
    if (orders.length === 0) {
        list.innerHTML = `<p style="color:#94a3b8; font-size:0.95rem;">لا توجد طلبات حجز مسجلة حتى الآن.</p>`;
        return;
    }
    list.innerHTML = orders.map((o, idx) => `
        <div style="background:#1e293b; padding:15px; border-radius:10px; border:1px solid #334155; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
                <div style="font-weight:bold; color:#fff; font-size:1.05rem;">👤 ${o.name} <span style="color:#fbbf24; font-size:0.85rem;">(${o.date})</span></div>
                <div style="color:#cbd5e1; font-size:0.9rem; margin-top:4px;">📞 الهاتف: <strong>${o.phone}</strong> | 🚛 المطلوب: <strong>${o.brand} - ${o.axle}</strong></div>
                ${o.notes ? `<div style="color:#94a3b8; font-size:0.85rem; margin-top:4px;">📝 ملاحظات: ${o.notes}</div>` : ''}
            </div>
            <div style="display:flex; gap:8px;">
                <a href="https://wa.me{o.phone.replace(/[^0-9]/g, '')}" target="_blank" style="background:#10b981; color:#fff; padding:6px 12px; border-radius:6px; font-size:0.85rem; font-weight:bold;">واتساب العميل</a>
                <button onclick="deleteOrder(${idx})" style="background:#ef4444; color:#fff; border:none; padding:6px 12px; border-radius:6px; font-size:0.85rem; cursor:pointer;">حذف</button>
            </div>
        </div>
    `).join('');
}

function deleteOrder(index) {
    if (confirm("هل تريد حذف هذا الطلب من الإدارة؟")) {
        orders.splice(index, 1);
        localStorage.setItem('alhamdOrders', JSON.stringify(orders));
        renderOrders();
    }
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
            renderOrders();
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
    const newOrder = {
        name: document.getElementById('oName').value,
        phone: document.getElementById('oPhone').value,
        brand: document.getElementById('oBrand').value,
        axle: document.getElementById('oAxle').value,
        notes: document.getElementById('oNotes').value,
        date: new Date().toLocaleDateString('ar-EG')
    };

    orders.unshift(newOrder);
    localStorage.setItem('alhamdOrders', JSON.stringify(orders));
    renderOrders();
    e.target.reset();
    alert("✅ تم تسجيل حجزك بنجاح في إدارة شركة الحمد! سنتواصل معك قريباً.");
}

renderTrucks();
renderOrders();
