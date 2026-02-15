const properties = [
  { id: 1, title: "Investment Property", price: 2500000, description: "8x2 bedroom + 1x1 bedroom, income K22,000/month.", extension: "jpeg", category: "commercial" },
  { id: 2, title: "Office Complex", price: 2800000, description: "Prime 3-floor office complex for sale. Contact 79080814 for inspection.", extension: "jpeg", category: "listing" },
  { id: 3, title: "Boroko Unit", price: 6000, description: "Boroko – 3 bedroom unit at K6,000 per month.", extension: "jpeg", category: "listing" },
  { id: 4, title: "Morata Rental", price: 350, description: "Bedsitters K350, Single rooms K250. Water & power included.", extension: "jpeg", category: "listing" },
  { id: 5, title: "Duplex Property", price: 1500000, description: "Duplex: 3 bedrooms upstairs + 3 bedrooms downstairs. Valuation K1.6m, selling K1.5m negotiable. Contact 79080814.", extension: "jpeg", category: "listing" },
  { id: 13, title: "Property 13", price: 1300000, description: "Placeholder description.", extension: "jpeg", category: "commercial" },
  { id: 14, title: "Christmas Special Sale", price: 8000000, description: "Christmas Special Sale for 3 weeks. Was K10m, now K8m. Hurry before you miss the golden opportunity. Inbox for details.", extension: "jpeg", category: "commercial" },
  { id: 20, title: "Gerehu Investment Property", price: 3400000, description: "SALE: 9 units at Gerehu Stage 2. 3 mins walk to market. Fully furnished, tenanted, income K22,000/month. Valuation K3.6m, selling K3.4m negotiable.", extension: "jpeg", category: "commercial" },
  { id: 21, title: "Office Complex", price: 2800000, description: "Prime 3-floor office complex for sale. Contact 79080814 for inspection.", extension: "jpeg", category: "commercial" },
  { id: 22, title: "Units for Sale", price: 2300000, description: "Investment property: 2x3 bedrms upstairs + 6x self-contained units downstairs. Tenanted, income K12,000/month. Selling K2.3m negotiable. Contact 79080814.", extension: "jpeg", category: "listing" },
  { id: 24, title: "Boroko Units", price: 6000, description: "Boroko units available for rent.", extension: "jpeg", category: "listing" },
  { id: 25, title: "Boroko Unit", price: 6000, description: "Boroko – 3 bedroom unit at K6,000 per month.", extension: "jpeg", category: "listing" },
  { id: 26, title: "Duplex Property", price: 1500000, description: "Investment property: Duplex with 3 bedrms upstairs + 3 bedrms downstairs. Fully furnished, income K6,000/month. Valuation K1.6m, selling K1.5m negotiable. Contact 79080814.", extension: "jpeg", category: "commercial" },
  { id: 27, title: "Apartment Building", price: 5500000, description: "6 Apartment Units + 1 Stand Alone House. Fully furnished. Features: 2 bedrooms per unit, 3 bedroom house, private parking. Price K5.5m.", extension: "jpeg", category: "listing" },
  { id: 28, title: "Prime Business Property", price: 16000000, description: "Sale for K16m. PRIME PROPERTY FOR BUSINESS. Land area: 2,225 sq meters.", extension: "jpeg", category: "commercial" },
  { id: 29, title: "Boroko Unit", price: 6000, description: "Boroko – 3 bedroom unit at K6,000 per month.", extension: "jpeg", category: "listing" },
  { id: 30, title: "Morata Rental Rooms", price: 350, description: "Rental Rooms at Morata1. No bond fee. Bedsitters K350, Single rooms K250. Water & power included. Next to bus stop.", extension: "jpeg", category: "listing" },
  { id: 31, title: "Boroko Units", price: 6000, description: "Boroko – 3 bedroom units available at K6,000/month.", extension: "jpeg", category: "listing" },
  { id: 32, title: "Christmas Special Sale", price: 8000000, description: "Christmas special sale for 3 weeks. Price K8m. Hurry before you miss out. Inbox for details.", extension: "jpeg", category: "commercial" }
];

// Display Properties
function displayProperties(list) {
  const container = document.getElementById("results");
  if (!container) return;
  container.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "property-card";
    card.innerHTML = `
      <img src="images/${p.id}.${p.extension}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <p><strong>Price:</strong> ${p.price > 0 ? "K" + p.price.toLocaleString() : "N/A"}</p>
      <button onclick="contactSeller('${p.title}')">Contact Seller</button>
    `;
    container.appendChild(card);
  });
}

// Search Function
function searchProperties() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const results = properties.filter(p => p.title.toLowerCase().includes(query));
  displayProperties(results);
}

// Sort Function
function sortProperties(order) {
  let sorted = [...properties];
  if (order === "low-high") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (order === "high-low") {
    sorted.sort((a, b) => b.price - a.price);
  }
  displayProperties(sorted);
}

// Contact Seller
function contactSeller(propertyTitle) {
  alert(`You are interested in: ${propertyTitle}. Please contact the Director on +675 8166 4680 (WhatsApp or direct message).`);
}

// Initialize
window.onload = () => displayProperties(properties);
