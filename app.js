/*
  PENGATURAN TOKO:
  1. Ganti nomorWhatsApp dengan nomor admin format internasional tanpa +, spasi, atau strip.
     Contoh Indonesia: 6281234567890
  2. Ubah daftar game dan paket di bawah. Harga hanya contoh, silakan sesuaikan.
  3. Gambar game/banner taruh di folder assets dan sesuaikan nama file.
*/
const STORE_CONFIG = {
  namaToko: "RAVLY STORE",
  nomorWhatsApp: "6281234567890", // WAJIB GANTI DENGAN NOMOR PENJUAL
  mataUang: "IDR"
};

const games = [
  {id:"ml",name:"Mobile Legends",subtitle:"Diamond & Weekly Pass",image:"assets/game-mobile-legends.jpg",packages:[["5 Diamond",1500],["12 Diamond",3500],["28 Diamond",8000],["86 Diamond",22000],["172 Diamond",43000],["257 Diamond",64000],["Weekly Diamond Pass",28000]],zone:true},
  {id:"ff",name:"Free Fire",subtitle:"Diamond",image:"assets/game-free-fire.jpg",packages:[["5 Diamond",1000],["12 Diamond",2000],["50 Diamond",7000],["70 Diamond",9500],["140 Diamond",19000],["355 Diamond",47000],["720 Diamond",94000]],zone:false},
  {id:"pubg",name:"PUBG Mobile",subtitle:"UC",image:"assets/game-pubg.jpg",packages:[["60 UC",15000],["325 UC",75000],["660 UC",145000],["1800 UC",365000],["3850 UC",725000]],zone:false},
  {id:"hok",name:"Honor of Kings",subtitle:"Token",image:"assets/game-hok.jpg",packages:[["16 Token",5000],["80 Token",20000],["240 Token",55000],["400 Token",90000],["800 Token",175000]],zone:false},
  {id:"valo",name:"Valorant",subtitle:"Points",image:"assets/game-valorant.jpg",packages:[["125 VP",15000],["420 VP",50000],["700 VP",80000],["1375 VP",150000],["2400 VP",250000]],zone:false},
  {id:"genshin",name:"Genshin Impact",subtitle:"Genesis Crystal",image:"assets/game-genshin.jpg",packages:[["60 Genesis Crystal",16000],["300 + 30 Crystal",79000],["980 + 110 Crystal",249000],["1980 + 260 Crystal",479000]],zone:false},
  {id:"hsr",name:"Honkai: Star Rail",subtitle:"Oneiric Shard",image:"assets/game-hsr.jpg",packages:[["60 Shard",16000],["300 + 30 Shard",79000],["980 + 110 Shard",249000]],zone:false},
  {id:"codm",name:"Call of Duty Mobile",subtitle:"CP",image:"assets/game-codm.jpg",packages:[["31 CP",5000],["62 CP",10000],["127 CP",19000],["320 CP",47000],["800 CP",95000]],zone:false},
  {id:"roblox",name:"Roblox",subtitle:"Robux / Gift Card",image:"assets/game-roblox.jpg",packages:[["Gift Card  Robux",50000],["Paket Robux (konfirmasi admin)",0]],zone:false},
  {id:"aov",name:"Arena of Valor",subtitle:"Voucher",image:"assets/game-aov.jpg",packages:[["40 Voucher",10000],["90 Voucher",20000],["230 Voucher",50000]],zone:false},
  {id:"efootball",name:"eFootball",subtitle:"Coins",image:"assets/game-efootball.jpg",packages:[["130 Coins",16000],["550 Coins",65000],["1040 Coins",120000]],zone:false},
  {id:"other",name:"Game lainnya",subtitle:"Tanyakan ke admin",image:"assets/game-other.jpg",packages:[["Konsultasi produk",0]],zone:false}
];

const rupiah = n => n === 0 ? "Tanya admin" : new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const grid = document.getElementById("gameGrid");
const modal = document.getElementById("orderModal");
let selectedGame = null;

function renderGames(query=""){
  const filtered = games.filter(g => (g.name+" "+g.subtitle).toLowerCase().includes(query.toLowerCase()));
  grid.innerHTML = filtered.length ? filtered.map(g => `
    <article class="game-card" data-game="${g.id}" tabindex="0" role="button" aria-label="Pilih ${g.name}">
      <div class="game-art"><img src="${g.image}" alt="${g.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><div class="art-fallback" style="display:none">${g.name}</div></div>
      <div class="game-info"><h3>${g.name}</h3><p>${g.subtitle}</p><div class="game-bottom"><span>LIHAT PRODUK</span><b>↗</b></div></div>
    </article>`).join("") : `<div class="empty-state">Game tidak ditemukan. Coba kata kunci lain.</div>`;
  grid.querySelectorAll(".game-card").forEach(card => {
    const open = () => openOrder(card.dataset.game);
    card.addEventListener("click",open);
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
  });
}
function openOrder(id){
  selectedGame = games.find(g=>g.id===id);
  if(!selectedGame) return;
  document.getElementById("modalTitle").textContent = selectedGame.name;
  document.getElementById("modalSubtitle").textContent = "Pilih nominal dan isi data akun " + selectedGame.name + ".";
  document.getElementById("packageSelect").innerHTML = selectedGame.packages.map((p,i)=>`<option value="${i}">${p[0]} — ${rupiah(p[1])}</option>`).join("");
  document.getElementById("zoneField").style.display = selectedGame.zone ? "" : "none";
  document.getElementById("zoneId").required = !!selectedGame.zone;
  document.getElementById("zoneId").value = "";
  document.getElementById("userId").value = "";
  document.getElementById("nickname").value = "";
  document.getElementById("buyerContact").value = "";
  updatePrice();
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
}
function closeOrder(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
function updatePrice(){
  const p=selectedGame?.packages[Number(document.getElementById("packageSelect").value)];
  document.getElementById("selectedPrice").textContent=p?rupiah(p[1]):"-";
}
document.getElementById("packageSelect").addEventListener("change",updatePrice);
document.getElementById("closeModal").addEventListener("click",closeOrder);
modal.addEventListener("click",e=>{if(e.target===modal)closeOrder();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeOrder();});
document.getElementById("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!selectedGame) return;
  if(!/^[0-9]{9,15}$/.test(STORE_CONFIG.nomorWhatsApp)){
    alert("Nomor WhatsApp penjual belum diatur. Buka app.js lalu ganti STORE_CONFIG.nomorWhatsApp.");
    return;
  }
  const pack=selectedGame.packages[Number(document.getElementById("packageSelect").value)];
  const userId=document.getElementById("userId").value.trim();
  const zone=document.getElementById("zoneId").value.trim();
  const nickname=document.getElementById("nickname").value.trim()||"-";
  const contact=document.getElementById("buyerContact").value.trim()||"-";
  const message=[
    `Halo Admin ${STORE_CONFIG.namaToko}, saya ingin melakukan pemesanan top up.`,
    ``,
    `*DETAIL PESANAN*`,
    `Game: ${selectedGame.name}`,
    `Produk: ${pack[0]}`,
    `Harga: ${rupiah(pack[1])}`,
    `User ID: ${userId}`,
    selectedGame.zone?`Zone ID/Server: ${zone}`:null,
    `Nickname: ${nickname}`,
    `Kontak pembeli: ${contact}`,
    ``,
    `Mohon konfirmasi total pembayaran dan instruksi pembayarannya. Saya akan mengirim bukti pembayaran di chat ini setelah membayar.`
  ].filter(Boolean).join("\n");
  const url=`https://wa.me/${STORE_CONFIG.nomorWhatsApp}?text=${encodeURIComponent(message)}`;
  window.open(url,"_blank","noopener,noreferrer");
  closeOrder();
});
document.getElementById("gameSearch").addEventListener("input",e=>renderGames(e.target.value));
document.getElementById("helpWhatsapp").href=`https://wa.me/${STORE_CONFIG.nomorWhatsApp}?text=${encodeURIComponent("Halo admin "+STORE_CONFIG.namaToko+", saya ingin bertanya tentang pesanan.")}`;
document.getElementById("year").textContent=new Date().getFullYear();

const track=document.getElementById("heroTrack"),slides=[...document.querySelectorAll(".hero-slide")],dots=document.getElementById("sliderDots");
let slideIndex=0,slideTimer;
slides.forEach((_,i)=>{const b=document.createElement("button");b.setAttribute("aria-label",`Banner ${i+1}`);b.addEventListener("click",()=>showSlide(i));dots.appendChild(b);});
function showSlide(i){slideIndex=(i+slides.length)%slides.length;track.style.transform=`translateX(-${slideIndex*100}%)`;[...dots.children].forEach((d,n)=>d.classList.toggle("active",n===slideIndex));}
function restartSlider(){clearInterval(slideTimer);slideTimer=setInterval(()=>showSlide(slideIndex+1),5000);}
document.getElementById("prevSlide").addEventListener("click",()=>{showSlide(slideIndex-1);restartSlider();});
document.getElementById("nextSlide").addEventListener("click",()=>{showSlide(slideIndex+1);restartSlider();});
showSlide(0);restartSlider();
const menuToggle=document.getElementById("menuToggle");
menuToggle.addEventListener("click",()=>document.querySelector(".desktop-nav").classList.toggle("show"));
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".desktop-nav").classList.remove("show")));
renderGames();
