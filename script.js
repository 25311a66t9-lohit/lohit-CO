const bikes = [
  ["Harley-Davidson","Sportster S","₹28,00,000","Sportster","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Nightster","₹18,40,000","Cruiser","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Nightster Special","₹20,80,000","Cruiser","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Fat Boy","₹42,00,000","Cruiser","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Fat Bob","₹42,80,000","Cruiser","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Breakout","₹43,60,000","Cruiser","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Low Rider S","₹30,00,000","Cruiser","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Low Rider ST","₹34,40,000","Cruiser","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Heritage Classic","₹38,40,000","Cruiser","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Softail Standard","₹30,40,000","Cruiser","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Street Bob","₹32,00,000","Cruiser","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Street Glide","₹58,00,000","Touring","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Street Glide Ultra","₹60,00,000","Touring","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Road Glide","₹60,40,000","Touring","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Road Glide Limited","₹62,80,000","Touring","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Road Glide 3","₹60,00,000","Touring","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Road King Special","₹58,40,000","Touring","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Pan America 1250 Special","₹44,00,000","Adventure","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Pan America 1250 ST","₹42,40,000","Adventure","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Freewheeler","₹66,00,000","Trike","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","Tri Glide Ultra","₹70,00,000","Trike","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","CVO Street Glide","₹80,00,000","CVO","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","CVO Road Glide","₹82,00,000","CVO","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","CVO Pan America","₹70,00,000","CVO","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Harley-Davidson","CVO Road Glide ST","₹88,00,000","CVO","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Kawasaki","Ninja H2R","₹79,90,000","Hyperbike","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Kawasaki","Ninja ZX-10R","₹32,40,000","Superbike","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Kawasaki","Z H2","₹42,00,000","Super Naked","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["Triumph","Rocket 3 R","₹34,00,000","Super Cruiser","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Triumph","Speed Triple 1200 RS","₹31,00,000","Hyper Naked","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Triumph","Daytona 660","₹18,40,000","Sport","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["Suzuki","Hayabusa","₹32,00,000","Hyperbike","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Suzuki","GSX-R1000R","₹38,00,000","Superbike","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["BMW","M 1000 RR","₹60,00,000","Superbike","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["BMW","S 1000 RR","₹42,00,000","Superbike","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Ducati","Panigale V4 R","₹88,00,000","Superbike","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Ducati","Streetfighter V4 S","₹44,00,000","Hyper Naked","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["Yamaha","YZF-R1M","₹62,00,000","Superbike","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["Honda","CBR1000RR-R SP","₹50,00,000","Superbike","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Aprilia","RSV4 Factory","₹52,00,000","Superbike","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"],
  ["MV Agusta","Rush 1000","₹70,00,000","Hyper Naked","https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85"],
  ["KTM","RC 8C","₹66,00,000","Track","https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85"],
  ["Norton","V4SV","₹76,00,000","Superbike","https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=85"]
];

const cars = [
  ["Aston Martin","Valhalla","₹16,00,00,000","https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=85"],
  ["Range Rover","SV","₹10,00,00,000","https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85"],
  ["BMW","XM Label","₹8,00,00,000","https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=85"],
  ["Mercedes-Benz","AMG SL 63","₹7,20,00,000","https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=900&q=85"],
  ["Pagani","Utopia","₹36,00,00,000","https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=900&q=85"],
  ["Lotus","Evija","₹40,00,00,000","https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85"],
  ["Porsche","911 GT3 RS","₹7,80,00,000","https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85"],
  ["Lamborghini","Revuelto","₹16,40,00,000","https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=85"],
  ["Skoda","Enyaq RS","₹2,40,00,000","https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=900&q=85"],
  ["Ferrari","SF90 Stradale","₹14,40,00,000","https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=900&q=85"]
];

let cart = JSON.parse(localStorage.getItem("lohitCart") || "[]");
let activeFilter = "All";

function card(item, type){
  const [brand,name,price,category,image] = type === "bike" ? item : [item[0],item[1],item[2],"Supercar",item[3]];
  const id = `${type}-${brand}-${name}`.replace(/[^a-z0-9]/gi,"").toLowerCase();
  return `<article class="product-card">
    <div class="product-image"><img src="${image}" alt="${brand} ${name}" loading="lazy"><span class="product-tag">${category}</span>
      <button class="quick-add" data-id="${id}" data-name="${name}" data-brand="${brand}" data-price="${price}" data-image="${image}">Add to garage</button>
    </div>
    <div class="product-info"><div class="product-brand">${brand}</div><h3 class="product-name">${name}</h3><div class="product-price">${price}</div></div>
  </article>`;
}

function render(){
  const term = document.getElementById("searchInput").value.trim().toLowerCase();
  const visible = bikes.filter(b => (activeFilter === "All" || b[0] === activeFilter || (activeFilter === "Other" && !["Harley-Davidson","Kawasaki","Triumph","Suzuki","BMW","Ducati"].includes(b[0]))) && (!term || b.join(" ").toLowerCase().includes(term)));
  document.getElementById("bikeGrid").innerHTML = visible.map(b => card(b,"bike")).join("");
  document.getElementById("harleyGrid").innerHTML = bikes.filter(b => b[0] === "Harley-Davidson").map(b => card(b,"bike")).join("");
  document.getElementById("carGrid").innerHTML = cars.map(c => card(c,"car")).join("");
}

function saveCart(){localStorage.setItem("lohitCart",JSON.stringify(cart));updateCart();}
function updateCart(){
  document.getElementById("cartCount").textContent = cart.reduce((n,i)=>n+i.qty,0);
  document.getElementById("cartTotal").textContent = `₹${cart.reduce((n,i)=>n+i.price*i.qty,0).toLocaleString("en-IN")}`;
  document.getElementById("cartItems").innerHTML = cart.length ? cart.map(i=>`<div class="cart-item"><img src="${i.image}" alt="${i.name}"><div><div class="product-brand">${i.brand}</div><h4>${i.name}</h4><p>${i.displayPrice} × ${i.qty}</p></div><button class="remove-item" data-remove="${i.id}" aria-label="Remove ${i.name}">×</button></div>`).join("") : '<div class="empty-cart">Your garage is currently empty.</div>';
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartOverlay").classList.add("open");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartOverlay").classList.remove("open");}
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-id]");
  if(add){
    const id=add.dataset.id, existing=cart.find(i=>i.id===id);
    existing ? existing.qty++ : cart.push({id,name:add.dataset.name,brand:add.dataset.brand,displayPrice:add.dataset.price,price:Number(add.dataset.price.replace(/[^0-9]/g,"")),image:add.dataset.image,qty:1});
    saveCart();openCart();
  }
  const remove=e.target.closest("[data-remove]");
  if(remove){cart=cart.filter(i=>i.id!==remove.dataset.remove);saveCart();}
});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render();}));
const searchPanel=document.getElementById("searchPanel");
document.getElementById("searchToggle").addEventListener("click",()=>{searchPanel.classList.add("open");document.getElementById("searchInput").focus();});
document.getElementById("closeSearch").addEventListener("click",()=>searchPanel.classList.remove("open"));
document.getElementById("searchInput").addEventListener("input",render);
document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".desktop-nav").classList.toggle("mobile-open"));
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".desktop-nav").classList.remove("mobile-open")));
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("cartOverlay").addEventListener("click",closeCart);
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="Welcome to the inner circle.";e.target.reset();});
render();updateCart();
