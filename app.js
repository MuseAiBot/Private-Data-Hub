// Fake sample data only. No real information, no network calls.
const samples=[
 {tag:"Hint",title:"Blue folder",note:"Sample hint: the blue folder is in the desk drawer."},
 {tag:"Reminder",title:"Renewal month",note:"Sample reminder: check renewals in spring."},
 {tag:"Badge",title:"First Steps",note:"Sample badge for finishing a first tidy-up."},
 {tag:"Collection",title:"Home papers",note:"Sample collection with three invented items."},
 {tag:"Hint",title:"Spare key story",note:"Sample hint written as a short story you remember."},
 {tag:"Achievement",title:"Calm Week",note:"Sample achievement for a week of small check-ins."}
];
const el=document.getElementById("cards");
function render(list){el.innerHTML=list.map(s=>`<article class="card"><p class="tag">${s.tag}</p><h3>${s.title}</h3><p>${s.note}</p></article>`).join("");}
render(samples);
document.getElementById("shuffle").addEventListener("click",()=>render([...samples].sort(()=>Math.random()-0.5)));
