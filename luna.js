const products = [
    {id:1,name:"samasung galaxy a21s",price:2900000,image:"picture.jpg"},
     {id:1,name:"samasung galaxy a21s",price:2900000,image:"picture2.jpg"},
      {id:1,name:"samasung galaxy a21s",price:2900000,image:"picture3.jpg"},
       {id:1,name:"samasung galaxy a21s",price:2900000,image:"picture4.jpg"},
        {id:1,name:"samasung galaxy a21s",price:2900000,image:"picture5.jpg"},
];

let cart =[];

function render(list,id){
    const c=document.getElementById(id);
    c.innerHTML="";
    list.forEach( p=> {
        const el=document.createElement('div');
        el.className="col-md-4";
        el.innerHTML=`
        <div class="card text-center">
        <img src="${p.image}" alt="${p.name}">
        <div class="card-body">
        <h5>${p.name}</h5>
        <p class="text-muted">Rp  ${p.price.toLocaleString()}</p>
        <button class="btn btn-primary btn-sm" onclick="addToCart (${p.id})">Tambah</button"
        </div>
        </div> `;
    c.appendChild(el);

    });

}

function addToCart(id){
    const p=products.find(x=>x.id===id);
    const f=cart.find(x=>x.id===id);
    f?f.qty++:cart.push({...p,qty:1});
    document.getElementById("cartCount").innerText=cart.reduce((a,b)=>a+b.qty,0);
    alert (`${p.name} ditambahkan ke keranjang 🛒`);
}

document.getElementById("checkoutBtn").addEventListener("click",()=>{
    if(!cart.length)return alert("Keranjang kosong!");
    const total=cart.reduce((a,b)=>a+b.qty*b.price,0);
    alert(`Terima kasihtelah berbelanja💙\nTotal: Rp ${total.toLocaleString()}`);
    cart=[];document.getElementById("cartCount").innerText=0;
    });

    render(products.filter(p=>p.best),"bestseller");
    render(products,"products");