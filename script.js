'use strict';
const menu=[
['Ribeye Cheesesteak','Hot subs','A classic from the published hot-sub menu.',12],
['Chicken Cheesesteak','Hot subs','Chicken cheesesteak, made your way.',11],
['Italian Sub','Hot subs','An Italian-style favorite from the sub menu.',11],
['Meatball Sub','Hot subs','The comforting hot-sub classic.',11],
['Cheeseburger','Burgers','The familiar bar-and-grill staple.',10],
['Cheeseburger Your Way','Burgers','Inspired by the menu’s build-your-own option.',12],
['White Broccoli & Cheese','Pizza','A specialty white pie from the published menu.',14],
['White Buffalo Chicken','Pizza','A specialty pizza with buffalo chicken.',15],
['Meat Wagon','Pizza','A hearty specialty pie.',16],
['Chicken Wings','Wings','Choose a sauce before adding to your order.',12],
['Italian Stromboli','Stromboli','An Italian favorite from the stromboli menu.',13],
['Ribeye Cheesesteak Stromboli','Stromboli','Cheesesteak in a stromboli.',14],
['Spaghetti & Meatballs','Dinners','A comforting pasta classic.',14],
['Chicken Parm over Pasta','Dinners','Chicken parmesan served over pasta.',15]
];
let cart={},method='pickup',category='All',toastTimer;
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const dialog=document.querySelector('#cart');
const categories=['All',...new Set(menu.map(m=>m[1]))];
document.querySelector('.filters').innerHTML=categories.map(c=>`<button data-category="${c}" aria-pressed="${c==='All'}">${c}</button>`).join('');
function renderMenu(){document.querySelector('#items').innerHTML=menu.map((m,i)=>category==='All'||category===m[1]?`<article class="item"><div><h3>${m[0]}</h3><p>${m[2]}</p>${m[1]==='Wings'?'<label for="sauce">Wing sauce</label><select id="sauce"><option>Mild</option><option>Hot</option><option>BBQ</option><option>Honey BBQ</option><option>Butter Garlic</option></select>':''}</div><button data-add="${i}" aria-label="Add ${m[0]} for demo price ${money(m[3])}">Add · ${money(m[3])}</button></article>`:'').join('')}
function setMode(mode){method=mode;document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));document.querySelector('#mode-note').textContent=mode==='pickup'?'Pickup preview · 9933 Bear Creek Boulevard':'Delivery preview · Area, fees and timing to be confirmed';document.querySelector('#delivery-details').hidden=mode!=='delivery';document.querySelector('#confirmation').hidden=true;renderCart()}
function renderCart(){let count=0,sub=0;document.querySelector('#cart-items').innerHTML=Object.entries(cart).map(([key,item])=>{const m=menu[item.id];count+=item.qty;sub+=m[3]*item.qty;return `<div class="cart-row"><div><strong>${m[0]}</strong>${item.sauce?`<br>${item.sauce}`:''}<br>${money(m[3]*item.qty)}</div><div class="quantity"><button data-change="${key}" data-delta="-1" aria-label="Remove one ${m[0]}">−</button><span>${item.qty}</span><button data-change="${key}" data-delta="1" aria-label="Add one ${m[0]}">+</button></div></div>`}).join('')||'<p style="padding:25px 0">Your order is empty. Add something from the menu to begin.</p>';document.querySelector('#count').textContent=count;document.querySelector('#totals').innerHTML=`<p><strong>Demo food subtotal</strong><strong>${money(sub)}</strong></p><small>Illustrative prices only. Tax${method==='delivery'?', delivery fee':''} and final total are not calculated in this preview.</small>`;document.querySelector('#checkout').disabled=count===0}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.category){category=b.dataset.category;document.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',x===b));renderMenu()}if(b.dataset.mode)setMode(b.dataset.mode);if(b.dataset.add!==undefined){const id=Number(b.dataset.add),sauce=id===9?document.querySelector('#sauce').value:'',key=id+'_'+sauce.replaceAll(' ','-');if(cart[key])cart[key].qty++;else cart[key]={id,sauce,qty:1};renderCart();document.querySelector('#confirmation').hidden=true;const t=document.querySelector('#toast');t.textContent=menu[id][0]+' added to your demo order';t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}if(b.dataset.change){const key=b.dataset.change;cart[key].qty+=Number(b.dataset.delta);if(cart[key].qty<=0)delete cart[key];renderCart();document.querySelector('#confirmation').hidden=true}});
document.querySelector('#bag').onclick=()=>{renderCart();dialog.showModal()};document.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
document.querySelector('#try-delivery').onclick=()=>{setMode('delivery');document.querySelector('#menu').scrollIntoView({behavior:'smooth'})};document.querySelector('#checkout').onclick=()=>{const c=document.querySelector('#confirmation');c.hidden=false;c.innerHTML=`<h3>${method==='delivery'?'Delivery':'Pickup'} checkout preview</h3><p>Your demo order is ready for review. No order was placed and no payment was collected. A live checkout would confirm availability, ${method==='delivery'?'delivery eligibility, ':''}taxes and the final total before payment.</p><p style="margin-top:14px">For a real order, call <a href="tel:+15702356973">(570) 235-6973</a>.</p>`;c.scrollIntoView({behavior:'smooth',block:'nearest'})};renderMenu();renderCart();
