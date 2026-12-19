const PRESETS={
 weekend:['2 outfits','Sleepwear','Toothbrush + toothpaste','Phone charger','Power bank','Wallet / CNIC','Underwear + socks','Deodorant','Small towel','Snacks for the road'],
 business:['Formal shirt x2','Trousers','Blazer','Laptop + charger','Notebook + pen','ID card / documents','Formal shoes','Toiletry bag','Phone charger','Ironed outfit for day 1'],
 beach:['Swimwear','Sunscreen','Sunglasses','Beach towel','Slippers','Waterproof phone pouch','Hat / cap','Extra dry clothes','Water bottle','Snacks'],
 family:['Gifts for family','2–3 outfits','Sleepwear','Toiletries','Phone charger','Medicines','Wallet / CNIC','Comfortable shoes','Snacks to share','Power bank'],
 hiking:['Hiking shoes','Backpack','Water bottle (1L+)','Torch / headlamp','First aid kit','Rain jacket','Energy snacks','Sunscreen','Extra socks','Power bank']};
const $=id=>document.getElementById(id);
let items=JSON.parse(localStorage.getItem('era-packing')||'[]');
function persist(){localStorage.setItem('era-packing',JSON.stringify(items));}
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function render(){const total=items.length,done=items.filter(i=>i.done).length;
 const pct=total?Math.round(done/total*100):0;
 $('pct').textContent=pct+'%';$('count').textContent=done+'/'+total;$('barFill').style.width=pct+'%';
 $('list').innerHTML=total?items.map((it,i)=>'<div class="item'+(it.done?' done':'')+'"><input type="checkbox" data-i="'+i+'" '+(it.done?'checked':'')+' aria-label="Mark packed"><span>'+esc(it.text)+'</span><button class="ghost" data-del="'+i+'">Delete</button></div>').join(''):'<p class="muted">Your list is empty. Load a trip list above or add items yourself.</p>';
 $('list').querySelectorAll('input[type=checkbox]').forEach(cb=>cb.onchange=()=>{items[+cb.dataset.i].done=cb.checked;persist();render();
  if(items.length&&items.every(i=>i.done))$('msg').textContent='★ 100% packed — you are ready to go!';});
 $('list').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{items.splice(+b.dataset.del,1);persist();render();});}
$('loadBtn').onclick=()=>{const preset=PRESETS[$('trip').value];
 const existing=new Set(items.map(i=>i.text.toLowerCase()));let added=0;
 preset.forEach(t=>{if(!existing.has(t.toLowerCase())){items.push({text:t,done:false});added++;}});
 persist();render();$('msg').textContent='✓ Added '+added+' items for your trip.';};
function addItem(){const t=$('newItem').value.trim();if(!t){$('msg').textContent='Write an item first.';return;}
 items.push({text:t,done:false});$('newItem').value='';persist();render();}
$('addBtn').onclick=addItem;
$('newItem').addEventListener('keydown',e=>{if(e.key==='Enter')addItem();});
$('uncheckBtn').onclick=()=>{items.forEach(i=>i.done=false);persist();render();};
$('clearBtn').onclick=()=>{items=[];persist();render();$('msg').textContent='List cleared.';};
$('exportBtn').onclick=()=>{if(!items.length){$('msg').textContent='Nothing to export yet.';return;}
 const text='ERA PACKING LIST\n\n'+items.map(i=>'['+(i.done?'x':' ')+'] '+i.text).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='era-packing-list.txt';a.click();URL.revokeObjectURL(a.href);};
if(!items.length){items=PRESETS.weekend.map(t=>({text:t,done:false}));persist();}
render();
