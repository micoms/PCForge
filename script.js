function showContactMessage() {
      const msg = document.getElementById('contactMessage');
      alert('Thank you! Your inquiry has been sent to our sales team.');
      
    }

    const parts = [
      { id: 1, name: 'Ryzen 7 7700X CPU', category: 'Processor', price: 18500.00, img: 'https://15rlfh1xhu.ufs.sh/f/seFhat5fmoHc7WkClsZftZYR4iUN9EIzxy1QjOhsSGLAv30d', desc: 'High-end gaming and productivity CPU with 8 cores and 16 threads for AM5 builds.' },
      { id: 2, name: 'RTX 4070 GPU', category: 'Graphics Card', price: 42000.00, img: 'https://15rlfh1xhu.ufs.sh/f/seFhat5fmoHczFTTC54T26PKYui4aVXBHhZ0ClsEeMDNnJv7', desc: 'Next-generation graphics card optimized for 1440p high-refresh-rate gaming.' },
      { id: 3, name: 'Kingston Fury Beast 32GB DDR5 5200MHZ Memory (Kit of 2) (KF552C40BBK2-32)', category: 'Memory', price: 5850.00, img: 'https://15rlfh1xhu.ufs.sh/f/seFhat5fmoHcgOYZJh1jWzSPyecEvNfVJTZ5QwkrBxXiHg42', desc: 'Kingston FURY Beast DDR5 MemoryUp to 6000MT/s* Kingston FURY™ Beast DDR5 memory brings the latest, cutting-edge technology for next-gen gaming platforms.' },
      { id: 4, name: 'Kingston NV3 1TB PCIe 4.0 M.2 NVME Solid State Drive', category: 'Storage', price: 3800.00, img: 'https://15rlfh1xhu.ufs.sh/f/seFhat5fmoHcDaLBjTbNntRMokJZEwuYpK6SzbT5iBv7Wm4V', desc: 'NV3 PCIe 4.0 NVMe SSD For high speed, low power storage needs Kingston’s NV3 PCIe 4.0 NVMe SSD is a next-gen storage solution powered by a Gen 4x4 NVMe controller, delivering read/write speeds up to 6,000/5,000MB/s1.' },
      { id: 5, name: 'ANSAITE PC CASE ATX 9 PWM ARGB Fans Pre-Installed, Mid-Tower Gaming PC Case', category: 'Chassis', price: 7598.00, img: 'https://15rlfh1xhu.ufs.sh/f/seFhat5fmoHcmmmLLAIQZhE3XzeKsbT746Ml51tjrRNpWm0H', desc: 'Spacious case with excellent airflow and premium tempered glass side panel.' },
      { id: 6, name: 'Asus TUF Gaming 850W Gold Power Supply', category: 'Power Supply', price: 8050.00, img: 'https://15rlfh1xhu.ufs.sh/f/seFhat5fmoHcGOt7YUVAdHtlKrbhW1ZnUD3FBeyp9qNsLMkO', desc: 'Built For The Long Haul The ASUS TUF Gaming 850W Gold packs military-grade strength, a flagship fan design, and PCB protection for efficient, durable power delivery. The result is a PSU that will reliably fuel your rig for years to come.​' },
      { id: 7, name: 'Asus ROG Strix B650-A Gaming WiFi Motherboard', category: 'Motherboard', price: 15695.00, img: 'https://15rlfh1xhu.ufs.sh/f/seFhat5fmoHcjH4KqOBhDrCPs8cgR4G3MtikzIbZW9ahYuQA', desc: 'ROG STRIX B650-A GAMING WIFI The ROG Strix B650-A Gaming WiFi comes equipped with potent performance and thermal prowess in a fresh-looking package.' }
    ];

    const cardContainer = document.getElementById('serviceCardContainer');
    const searchInput = document.getElementById('searchInput');
    const cartList = document.getElementById('cartList');
    const cartTotal = document.getElementById('cartTotal');
    let cart = [];

    function renderCards(data) {
      cardContainer.innerHTML = '';
      if (data.length === 0) {
        cardContainer.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#777;font-style:italic;">No parts match your search.</p>';
        return;
      }
      data.forEach(part => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span>${part.category}</span>
            <div class="price">₱${part.price.toFixed(2)}</div>
          </div>
          <h3>${part.name}</h3>
          <img src="${part.img}" alt="${part.name}">
          <p>${part.desc}</p>
          <button onclick="addToCart(${part.id})">Add to Cart</button>
        `;
        cardContainer.appendChild(card);
      });
    }

    function filterCards() {
      const q = searchInput.value.toLowerCase();
      const filtered = parts.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.price.toString().includes(q)
      );
      renderCards(filtered);
    }

    function addToCart(id) {
      const part = parts.find(p => p.id === id);
      cart.push(part);
      updateCart();
    }

    function updateCart() {
      cartList.innerHTML = '';
      let total = 0;
      cart.forEach(item => {
        total += item.price;
        const li = document.createElement('li');
        li.textContent = `${item.name} - ₱${item.price.toFixed(2)}`;
        cartList.appendChild(li);
      });
      cartTotal.textContent = total.toFixed(2);
    }

    function checkout() {
      if (cart.length === 0) {
        alert('Your cart is empty.');
      } else {
        alert(`Thank you for shopping with PC Forge! Your total is ₱${cartTotal.textContent}.`);
      }
    }

    searchInput.addEventListener('input', filterCards);
    document.addEventListener('DOMContentLoaded', () => renderCards(parts));