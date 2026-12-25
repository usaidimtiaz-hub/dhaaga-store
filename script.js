const products = [
  { name: "Brown Bomber Jacket", type: "Men", price: 6500, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=70&w=800" },
  { name: "Flannel Shirt", type: "Men", price: 2900, image: "https://images.unsplash.com/photo-1782227286076-4f5153a8cdac?auto=format&fit=crop&q=70&w=800" },
  { name: "Basic Tee", type: "Men", price: 1200, image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=70&w=800" },
  { name: "Knit Sweater", type: "Men", price: 3400, image: "https://images.unsplash.com/photo-1582719188393-bb71ca45dbb9?auto=format&fit=crop&q=70&w=800" },
  { name: "Summer Dress", type: "Women", price: 4200, image: "https://images.unsplash.com/photo-1782364742397-227d71bc0738?auto=format&fit=crop&q=70&w=800" },
  { name: "Red Dress", type: "Women", price: 4800, image: "https://images.unsplash.com/photo-1582116850476-002a84f235d3?auto=format&fit=crop&q=70&w=800" },
  { name: "Crochet Poncho", type: "Women", price: 3200, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=70&w=800" },
  { name: "Yellow Tracksuit", type: "Women", price: 5200, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=70&w=800" },
  { name: "Leather Boots", type: "Shoes", price: 7500, image: "https://images.unsplash.com/photo-1615420733091-6b320329987b?auto=format&fit=crop&q=70&w=800" }
];
const $ = id => document.getElementById(id);
const rs = n => "Rs. " + n.toLocaleString();
const bag = {};
let category = "All";

function show() {
  const word = $("search").value.toLowerCase();
  const list = products.filter(p => (category === "All" || p.type === category) && p.name.toLowerCase().includes(word));
  if ($("sort").value) list.sort((a, b) => $("sort").value === "low" ? a.price - b.price : b.price - a.price);
  $("products").innerHTML = list.length ? "" : "<p>No products found. Try another word.</p>";
  list.forEach(p => {
    const card = document.createElement("article");
    const sizes = p.type === "Shoes" ? ["40", "41", "42", "43"] : ["S", "M", "L", "XL"];
    card.innerHTML = `<div class="frame"><img src="${p.image}" alt="${p.name}"></div><h3>${p.name}</h3><p>${rs(p.price)}</p>
      <div class="pick"><select aria-label="Size">${sizes.map(s => `<option>${s}</option>`).join("")}</select><button>Add to bag</button></div>`;
    card.querySelector("button").onclick = () => {
      const key = `${p.name} (${card.querySelector("select").value})`;
      bag[key] = bag[key] || { price: p.price, qty: 0 };
      bag[key].qty++;
      update();
      $("bag").classList.add("open");
    };
    $("products").appendChild(card);
  });
  [...$("filters").children].forEach(b => b.classList.toggle("on", b.textContent === category));
}

function update() {
  let count = 0, total = 0;
  $("items").innerHTML = "";
  Object.entries(bag).forEach(([name, item]) => {
    count += item.qty;
    total += item.qty * item.price;
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `<span>${name}<br>${rs(item.price)}</span><span><button aria-label="Less">-</button> ${item.qty} <button aria-label="More">+</button></span>`;
    const [less, more] = row.querySelectorAll("button");
    less.onclick = () => { if (--item.qty === 0) delete bag[name]; update(); };
    more.onclick = () => { item.qty++; update(); };
    $("items").appendChild(row);
  });
  if ($("code").value.trim().toUpperCase() === "DHAAGA10") total = Math.round(total * 0.9);
  $("count").textContent = count;
  $("total").textContent = "Total: " + rs(total);
  const lines = Object.entries(bag).map(([name, item]) => `${name} x ${item.qty}`);
  $("summary").textContent = lines.length ? `Your order: ${lines.join(", ")}. Total: ${rs(total)}` : "Your bag is empty.";
}

["All", "Men", "Women", "Shoes"].forEach(name => {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => { category = name; show(); };
  $("filters").appendChild(b);
});
document.querySelectorAll("[data-cat]").forEach(a => a.onclick = () => { category = a.dataset.cat; show(); });
$("search").oninput = show;
$("sort").onchange = show;
$("code").oninput = update;
$("open").onclick = () => $("bag").classList.add("open");
$("close").onclick = () => $("bag").classList.remove("open");
$("checkout").onclick = () => { $("bag").classList.remove("open"); $("order").scrollIntoView(); };
$("orderForm").onsubmit = e => {
  e.preventDefault();
  if (!Object.keys(bag).length) { $("result").textContent = "Your bag is empty. Add a product first."; return; }
  const name = new FormData(e.target).get("name");
  $("result").textContent = `Thank you, ${name}. This is a demo, so no order was sent.`;
  e.target.reset();
};
$("join").onsubmit = e => { e.preventDefault(); e.target.reset(); $("joined").textContent = "Demo form: nothing was saved."; };
show();
update();
