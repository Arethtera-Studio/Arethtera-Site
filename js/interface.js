// Interface File
const entries=[["Character Sheet","♙"],["Inventory","▣"],["World Map","⌖"],["Abilities / Skills","✧"],["Profession","⚒"],["Finances","◈"],["Relationships","♧"],["Journal","▤"],["Settings","⚙"]];
const nav=document.getElementById("nav");
entries.forEach(([name,ico])=>{let b=document.createElement("button");b.className="navbtn";b.dataset.menu=name;b.innerHTML=`<span class="ico">${ico}</span><span class="navlabel">${name}</span>`;nav.appendChild(b)});
const $=id=>document.getElementById(id),overlay=$("overlay"),map=$("map");
const descriptions={"Town Market":"Merchants trade beneath colourful awnings as townsfolk move through the square.","Westfield Village":"A small settlement of cottages, workshops, and fields beyond the town road.","Northwatch":"A northern settlement near the wooded frontier.","Southern Farmlands":"Open fields, farmsteads, and country lanes stretch across the southern region.","Kargrim":"The Mountain Holds — a rugged northern realm of high peaks, mining settlements, and hardy communities.","Elenwynn":"The Woodland Realms — forested lands, ancient groves, and settlements shaped by the surrounding woods.","Valewood":"Fertile Lands & Village Life — productive farmland, market villages, and close-knit rural communities.","Thalorien":"The Royal Capital — seat of the crown, royal government, trade, scholarship, and artisan guilds."};
const regions={
"Kargrim":{subtitle:"The Mountain Holds",detail:"A mountainous realm known for its high peaks, rugged passes, and hardy settlements.",town:"Major town"},
"Elenwynn":{subtitle:"The Woodland Realms",detail:"A forested region of woodland communities, ancient groves, and winding rivers.",town:"Major town"},
"Valewood":{subtitle:"Fertile Lands & Village Life",detail:"The fertile heartlands, with cultivated fields, villages, and agricultural communities.",town:"Major town"},
"Thalorien":{subtitle:"The Royal Capital",detail:"The capital city and seat of royal power, with noble, trade, scholarly, artisan, residential, and riverside districts.",town:"Capital city"}
};
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$("toast").classList.remove("show"),2600)}
function setLocation(place){$("locationHeader").textContent=place;$("sceneLocation").textContent=place;$("locationTitle").textContent=place;$("locationDescription").textContent=descriptions[place]||"A location in the world of Arethtera.";$("status").textContent="You have selected "+place+".";map.hidden=true;toast("Location selected: "+place+". Travel is illustrative in this prototype.");}
function showRegion(name){
 const region=regions[name]; if(!region)return;
 $("regionInfo").hidden=false;
 $("mapSubtitle").textContent=name+" — "+region.subtitle;
 $("regionInfo").innerHTML=`<div class="region-info-kicker">REGION OF ARETHTERA</div><h2>${name}</h2><div class="region-subtitle">${region.subtitle}</div><p>${region.detail}</p><div class="region-type">${region.town}</div><button class="region-select" type="button" data-select-region="${name}">Select ${name}</button>${name==="Thalorien"?'<button class="region-city-map" type="button" id="openThalorienMap">View Thalorien City Map</button>':''}`;
 document.querySelectorAll(".map-hotspot").forEach(b=>b.classList.toggle("active",b.dataset.region===name));
 const cityButton=$("openThalorienMap"); if(cityButton)cityButton.addEventListener("click",showThalorienMap);
}
function showThalorienMap(){
 $("continentMap").hidden=true;
 $("regionInfo").hidden=true;
 $("mapBack").hidden=false;
 $("mapSubtitle").textContent="Thalorien — The Royal Capital";
 $("mapContent").innerHTML=`<div class="city-map-view"><img src="../images/thalorien-map.png" alt="Detailed illustrated city map of Thalorien, the Royal Capital"><p>Thalorien · The Royal Capital</p></div>`;
}
function returnToContinentMap(){
 $("mapContent").innerHTML=`<div class="mapcanvas" id="continentMap"><div class="world-map-stage"><img class="world-map-image" src="../images/world-map.png" alt="Illustrated map of the continent of Arethtera"><button class="map-hotspot kargrim" type="button" data-region="Kargrim" aria-label="Open Kargrim — The Mountain Holds"><span>Kargrim</span></button><button class="map-hotspot thalorien" type="button" data-region="Thalorien" aria-label="Open Thalorien — The Royal Capital"><span>Thalorien</span></button><button class="map-hotspot valewood" type="button" data-region="Valewood" aria-label="Open Valewood — Fertile Lands and Village Life"><span>Valewood</span></button><button class="map-hotspot elenwynn" type="button" data-region="Elenwynn" aria-label="Open Elenwynn — The Woodland Realms"><span>Elenwynn</span></button></div></div><aside class="region-info" id="regionInfo" aria-live="polite" hidden><div class="region-info-kicker">CONTINENT OF ARETHTERA</div><h2>Explore the known world</h2><p>Select one of the four marked regions on the map to view its description and available map details.</p><p class="region-note">Unexplored territory remains concealed by the fog of war.</p></aside>`;
 $("mapBack").hidden=true;
 $("mapSubtitle").textContent="Select a region to inspect its lands and settlements.";
}
const content={
"Character Sheet":`<div class="grid"><div class="card"><h3>Personal Details</h3><p><b>Name:</b> Alden<br><b>Age:</b> 24<br><b>Status:</b> Citizen<br><b>Birthplace:</b> Not recorded</p></div><div class="card"><h3>Physical Condition</h3><p><b>Health:</b> 100 / 100<br><b>Stamina:</b> 85 / 100<br><b>Hunger:</b> 20 / 100</p></div><div class="card"><h3>Character Background</h3><p>History, family origins, personality, and personal characteristics.</p></div><div class="card"><h3>Social Standing</h3><p>Reputation, status, community recognition, and personal milestones.</p></div></div>`,
"Inventory":`<div class="card"><h3>Carried Possessions</h3><div class="grid">${["Clothing","Food","Tools","Materials","Personal Items","Valuables"].map(x=>`<div class="card">◈ ${x}</div>`).join("")}</div><p>Items, equipment, storage, weight, and descriptions.</p></div>`,
"Abilities / Skills":`<div class="card"><h3>Skills and Abilities</h3>${["Craftsmanship","Agriculture","Trading","Cooking","Social Skills","Animal Husbandry"].map(x=>`<p>${x}<span style="float:right">Untrained</span></p>`).join("")}</div>`,
"Profession":`<div class="grid"><div class="card"><h3>Current Profession</h3><p>Not yet employed.</p></div><div class="card"><h3>Work and Opportunities</h3><p>Employment, available tasks, work history, and professional progression.</p></div></div>`,
"Finances":`<div class="card"><h3>Personal Ledger</h3><h2>125 Gold</h2><p>Income · Expenses · Transactions · Savings · Debts · Property</p></div>`,
"Relationships":`<div class="grid"><div class="card"><h3>Family</h3><p>Family members and household relationships.</p></div><div class="card"><h3>Acquaintances</h3><p>Friends, neighbours, colleagues, and contacts.</p></div><div class="card"><h3>Social Standing</h3><p>Reputation, trust, and community relationships.</p></div></div>`,
"Journal":`<div class="card"><h3>Personal Journal</h3><p><b>14th Day of Spring</b><br>Arrived at the Town Market. The marketplace is busy with merchants and townsfolk.</p><p>Events, discoveries, milestones, and personal notes will be recorded here.</p></div>`,
"Settings":`<div class="card"><h3>Game Settings</h3><p>Interface, display, audio, accessibility, and control preferences.</p><p><label><input type="checkbox" checked> Show contextual interaction hints</label></p><p><label><input type="checkbox" checked> Confirm before exiting</label></p></div>`,
"Exit Game":`<div class="card"><h3>Leave Arethtera?</h3><p>Your character's location and world state would be saved before exiting.</p><button class="close" onclick="toast('Save and exit are not connected in this prototype.')">Save and Exit</button> <button class="close" onclick="closePanel()">Return to Game</button></div>`
};
function openMenu(name){document.querySelectorAll(".navbtn[data-menu]").forEach(b=>b.classList.toggle("selected",b.dataset.menu===name));if(name==="World Map"){overlay.hidden=true;map.hidden=false;return}map.hidden=true;$("panelTitle").textContent=name;$("panelBody").innerHTML=content[name]||"";overlay.hidden=false}
function closePanel(){overlay.hidden=true;document.querySelectorAll(".navbtn").forEach(b=>b.classList.remove("selected"))}
document.addEventListener("click",e=>{let b=e.target.closest("[data-menu]");if(b)openMenu(b.dataset.menu)});
$("collapse").onclick=()=>$("sidebar").classList.toggle("collapsed");
$("closePanel").onclick=closePanel;$("mapBtn").onclick=()=>openMenu("World Map");
$("closeMap").onclick=()=>{map.hidden=true;document.querySelectorAll(".navbtn").forEach(b=>b.classList.remove("selected"))};
$("mapBack").onclick=returnToContinentMap;
map.addEventListener("click",e=>{
 const hotspot=e.target.closest("[data-region]");
 if(hotspot){showRegion(hotspot.dataset.region);return;}
 const select=e.target.closest("[data-select-region]");
 if(select){setLocation(select.dataset.selectRegion);}
});
$("interact").onclick=()=>toast("Nearby: Speak to merchant · Browse goods · Look around · Inspect stalls");
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!map.hidden)$("closeMap").click();else if(!overlay.hidden)closePanel()}if(e.key.toLowerCase()==="e"&&overlay.hidden&&map.hidden)toast("Nearby interactions: Speak to merchant · Browse goods · Look around")});
/* Production clock note: obtain authoritative UTC from the game server, then format it in the character's in-game IANA time zone. */
