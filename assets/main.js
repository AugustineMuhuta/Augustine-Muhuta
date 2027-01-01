/* Augustine main app, built on the website system. External so the intro never pays its parse cost:
   index.html injects this only after the doors finish (or at once
   on refresh / deep link / Arabic). */
/* app init deferred until the doors finish (English intro only):
   parsing/building the full app mid-intro was main-thread jank in the
   door glide. Refresh, deep links and Arabic run immediately. */
window.__amMain=function(){
var SERVICES=[
{id:"hse-supervision",n:"HSE Inspections and Supervision",img:"assets/svc-hse.jpg",img2:"assets/svc-hse2.jpg",alt:"Augustine Muhuta in a green helmet and red coveralls on site at Qatar Airways Tower 3",
 short:"A file can look perfect while the workface tells another story. My job is to believe what I see, then deal with it.",
 body:"My rounds take me through active areas while the job is moving, not after everyone has tidied up for a visit. Facade, cladding, glazing and glass work are trades I know from inside, so a shortcut, a loose fixing or a badly chosen anchor rarely hides for long. When something is unsafe, work pauses, the supervisor and I agree the correction, and the record stays open until the fix is proven on site. Incidents and near misses get the same stubborn treatment: I dig past the easy explanation to the root cause, because blaming the nearest worker teaches nobody anything. My reporting follows the Qatar Construction Specifications and ISO 45001 principles, giving management an honest picture across my assigned projects in Doha.",
 keys:["Daily walk-throughs of live work areas, faults corrected with the crew", "PPE spot checks and hazard spotting during normal operations", "Root-cause investigation of incidents, near misses and unsafe acts", "Corrective and preventive actions tracked until closure is proven", "Compliance reports shaped by QCS and ISO 45001 principles", "Side-by-side work with supervisors, engineers and subcontractors"]},
{id:"permit-to-work",n:"Permit to Work Coordination",img:"assets/svc-ptw.jpg",img2:"assets/svc-ptw2.jpg",alt:"Permit-controlled work at height, crew in a building maintenance unit on a tower rooftop",
 short:"Paper earns trust only when it matches the job. A permit should describe reality, not wish for it.",
 body:"High-risk work on my watch waits for a verified permit, and verification means more than a signature hunt. Names, competence, isolations, access routes and rescue provisions all have to line up with the job safety analysis and with conditions at the workface that morning. Conditions rarely stay frozen, though. Weather turns, crews change, scope quietly grows, and a sound permit can drift away from the task it authorised. I keep an eye on live permits through the shift, track expiry, and close each one formally after looking over the area to confirm it is safe, clean and handed back properly. Planned, authorised, controlled: that is how the work should feel.",
 keys:["Permit verification ahead of high-risk activities", "Competence, isolation, access and rescue details matched to the task", "Live tracking from issue through expiry to formal close-out", "Liaison with client permit issuers and site supervisors", "Mid-shift reviews when weather, crew or scope shifts", "Hand-back inspections leaving areas safe and clean"]},
{id:"risk-assessment-jsa",n:"Risk Assessment and Job Safety Analysis",img:"assets/svc-jsa.jpg",img2:"assets/svc-jsa2.jpg",alt:"A site team reviewing a job safety analysis together",
 short:"A useful analysis sounds like the job itself, told in the order the crew will live it.",
 body:"Scaffold erection, lifting, excavation, MEWP (mobile elevating work platform) operation, facade and glass works: each task gets broken into its true sequence long before tools come out. Hazards are named in plain words and matched with controls that fit that step, that crew and that location, rather than copied lines that could belong anywhere and protect nobody. Initial and residual risk scores are worked through and challenged, then the analysis, permit and method statement are pulled into one clear plan instead of three papers arguing with each other. If personnel, scope or conditions move, the document moves too. A crew should never need to guess what safe looks like.",
 keys:["Task-by-task analyses for construction and facade activities", "Plainly named hazards, each with controls that fit the step", "Initial and residual risk scored, challenged and verified", "One aligned plan across analysis, permit and method statement", "Clear language written for the people doing the work", "Revisions whenever scope, personnel or conditions move"]},
{id:"toolbox-talks",n:"Toolbox Talks and Safety Inductions",img:"assets/svc-toolbox.jpg",img2:"assets/svc-toolbox2.jpg",alt:"A supervisor leading a toolbox talk with a site crew",
 short:"Faces tell me whether a message landed. A signature alone never has.",
 body:"Gathering the crew is the easy part; making the next hour safer is the real work. We talk through the task ahead, where it can bite, what controls stand between people and harm, and exactly what happens if something goes wrong. Questions are welcome, disagreement is useful, and understanding gets tested in conversation rather than assumed from nodding heads. New starters, subcontractors and visitors hear site rules, emergency arrangements and the standard expected from day one during induction. Attendance records are kept properly, of course, yet the measure that matters walks away with the crew: alert, informed, watching out for each other.",
 keys:["Morning briefings shaped around the day's riskiest tasks", "Inductions for new starters, subcontractors and visitors", "Emergency actions explained in words people remember", "English and communicable Hindi used on site", "Understanding tested through questions and conversation", "Attendance and briefing records kept ready to prove"]},
{id:"work-at-height",n:"Work at Height and Access Equipment",img:"assets/real-night-facade.jpg",img2:"assets/real-night-facade.jpg",alt:"Boom lift working at height against an illuminated facade at night",
 short:"Gravity is patient and unforgiving. Respect for height has to be built into every shift.",
 body:"I learned this trade from the tools, replacing glass and applying silicone from building maintenance units and manlifts, working alongside a certified operator under my Work at Height training. That memory stays with me whenever a crew prepares to go up. Harnesses, lanyards and anchor points are examined, scaffold condition and tagging are questioned, and rescue arrangements must be real, rehearsed and reachable, never decorative paperwork. Boom lifts, scissor lifts and other MEWPs stay under watch while they operate; cradle, BMU and manlift work is supervised, rope access teams are coordinated, and people below are protected by exclusion zones. Weather, loose tools, a missing control: any of these can stop the job. No safe system, no work.",
 keys:["Harness, lanyard and anchor examinations before anyone goes up", "Scaffold condition and tagging questioned, defects reported", "Boom lift, scissor lift and MEWP operation kept under watch", "Cradle, BMU and manlift supervision; rope access teams coordinated", "Exclusion zones shielding people and property below", "Rescue readiness and weather judgement through the task"]},
{id:"high-risk-operations",n:"Lifting, Excavation and High-Risk Operations",img:"assets/svc-glass.jpg",img2:"assets/svc-lifting-glass.jpg",alt:"Glass panel lifted with a suction lifter at QIB Tower at night",
 short:"A heavy panel hanging in the air changes the mood of a site. Calm planning keeps that mood under control.",
 body:"Lifting, excavation and heavy panel handling are shaped around the equipment available, the competence in the crew and everyone who might wander into harm's way. Glass panels and cladding get particular respect from me; trade experience taught me how they swing, settle and catch the wind, and how quickly confidence can outrun control. Exclusion zones stay firm during lifts, excavation access and edge protection are scrutinised, and occupants, public areas and finished surfaces are shielded from the work. Fire extinguishers, escape routes and emergency actions sit alongside the task rather than in a forgotten corner. Facade knowledge is one strength inside a wider occupational health and safety practice, brought to wherever risk runs highest.",
 keys:["Lift supervision with firm exclusion zones", "Excavation access and edge protection under scrutiny", "Heavy glass and cladding moves planned around panel behaviour", "Extinguishers, escape routes and emergency actions kept live", "Occupants, public areas and finished surfaces shielded", "Engineers and supervisors aligned ahead of difficult tasks"]}
];
var CLIENTS=[
["proj-qibbank-main","QIB Bank Street","Safety Officer · October 2026","A marble facade inspection carried out by a rope access team under my safety supervision: sounding each panel, checking fixings and recording condition, high above the street.","I verified the team's controls and rescue arrangements, kept the area below excluded, and ensured the photographic record supported every finding.","QIB Bank Street facade during marble inspection by rope access team","50% 45%","",[["proj-qibbank-1","Rope access technician inspecting marble facade at QIB Bank Street"],["proj-qibbank-2","Rope access marble inspection high on QIB Bank Street facade"],["proj-qibbank-3","QIB Bank Street building facade during marble inspection"]]],
["proj-shamoukh-bmu","Al Shamoukh Tower","Safety Officer · August 2026","Silicone application across the tower facade from the building maintenance unit, with a rope access team working under my safety supervision. Long drops and moving cradles leave no room for a loose tool or a missed anchor check.","Safety officer for the BMU works and coordinator for the rope access team. Harness and anchor checks, cradle controls, weather judgement and protection of people below.","Building maintenance unit cradle against a glass facade, street far below","50% 45%","",[["proj-shamoukh-tower","Al Shamoukh Tower seen from below with the building maintenance unit on its facade"],["proj-shamoukh-ledge","Silicone work from the ledge at Al Shamoukh Tower"],["proj-shamoukh-day","Building maintenance unit cradle at the top of Al Shamoukh Tower in daylight"],["proj-shamoukh-roof","Silicone work on the roof edge at Al Shamoukh Tower at night"],["proj-shamoukh-ropesetup","Rope access setup on the roof at Al Shamoukh Tower"]]],
["proj-eye-qatar","Qatar Airways Tower 3","Project Site","The Eye of Qatar, one of Doha's most recognisable facades. I serve on this project as part of my assigned work across the city.","Daily inspections, permit verification, toolbox talks, inductions and compliance monitoring across assigned work areas.","Qatar Airways Tower 3, the Eye of Qatar, gold facade seen from below","50% 45%","",[["proj-tower3-officer","Augustine Muhuta in a green helmet and red coveralls on site at Qatar Airways Tower 3"],["svc-hse2","Toolbox talk at Qatar Airways Tower 3"]]],
["proj-qib-rope","QIB Towers","Crew · March 2025","Glass replacement high on the tower with rope access people and the building maintenance unit, the sea spread out far below. This is where the trade taught me what height asks of a person.","Crew member replacing glass, following harness, anchor and dropped-object controls throughout.","Glass replacement team working at height high above the sea","50% 45%","",[["svc-glass","Glass replacement at QIB Tower, high above the sea"],["proj-qib-sea","Glass replacement at QIB Tower above the sea"],["proj-qib-night","Night glass handling with a suction lifter at QIB Tower"]]]];
var REVIEWS=[
["NEBOSH International General Certificate","The international benchmark qualification in occupational health and safety, covering risk management, workplace hazards and the legal framework within which safety is managed.","Issued October 2025","NEBOSH","cert-nebosh"],
["IOSH Managing Safely","A management qualification in health and safety, covering risk assessment, incident investigation and building a positive safety culture.","Issued December 2025","IOSH","cert-iosh"],
["Basic Safety Officer Training","Training in the core duties of a safety officer, including site inspection and hazard control in construction and maintenance work.","Valid until June 2028","Leaders Training Centre","cert-safety-officer"],
["Work at Height Safety Training","Fall protection, harness inspection and safe systems of work for scaffold, MEWP, cradle, BMU and manlift tasks.","Valid until June 2028","Leaders Training Centre","cert-work-at-height"],
["Basic First Aid and CPR","Immediate first response on site, including cardiopulmonary resuscitation, until medical assistance arrives.","Valid until June 2028","Leaders Training Centre","cert-first-aid"],
["Basic Fire Warden Safety Training","Fire prevention, evacuation responsibilities and correct use of extinguishers in site emergencies.","Valid until June 2028","Leaders Training Centre","cert-fire-warden"]];
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function pad(n){return (n<10?"0":"")+n}
/* English only personal site: identity helpers keep the app
   structure and animation code unchanged. */
function isAr(){return false}
function t(en){return en}
function svcName(s){return s.n}
function svcShort(s){return s.short}
function svcBody(s){return s.body}
function svcAlt(s){return s.alt}
function svcKeys(s){return s.keys}
function svcCardTxt(s){return CARD_TXT[s.id]||s.short}
function applyStatic(){}
function setLangUI(){var b=document.getElementById("burger");if(b)b.setAttribute("aria-label",b.getAttribute("aria-expanded")==="true"?"Close menu":"Open menu")}
function syncLangUrl(){}
function setLanguage(){}
/* card presentation: one-line index, short balanced summary (full text stays on the
   detail page), per-photo focal point so heads survive the uniform 16:10 crop */
var CARD_TXT={
"hse-supervision":"Out on the workface every day, I compare real practice with the agreed plan, put faults right with the crew, and chase every action until it closes.",
"permit-to-work":"Permits pass through my hands only when people, isolations, access and rescue arrangements match the task waiting outside the office.",
"risk-assessment-jsa":"Give me the real sequence of a task and I will turn it into a plain-language analysis the crew can actually follow.",
"toolbox-talks":"English and communicable Hindi help me land the message, because a warning nobody understands protects nobody.",
"work-at-height":"Harnesses, anchors, scaffolds, manlifts and rescue plans all get my attention, because gravity gives very little warning.",
"high-risk-operations":"Suspended panels, open excavations and fire risk demand calm planning, clear zones and a supervisor who stays present."};
var CARD_POS={
"hse-supervision":"50% 30%","permit-to-work":"50% 42%","risk-assessment-jsa":"50% 36%",
"toolbox-talks":"50% 38%","work-at-height":"50% 62%","high-risk-operations":"50% 42%"};
/* WebP variants sized to the card box (about 400px desktop, full width on
   phones). Phones get a dedicated <source> capped at 480px wide: the old
   72vw sizes hint still let high-density phones pick the 720px file
   (~80KB for the three What We Do cards); the 480px phone files total
   ~41KB and still cover the ~350px card box. Desktop candidates and
   sizes are unchanged. decoding is async and the photo fades in over
   the navy skeleton only once loaded (img.ld), never half-painted. */
function cardMedia(s){
 var attrs='alt="'+esc(svcAlt(s))+'" width="800" height="500" loading="lazy" decoding="async" fetchpriority="low" onload="this.classList.add(\'ld\')" style="object-position:'+(CARD_POS[s.id]||"50% 40%")+'"';
 var m=/^assets\/([a-z0-9-]+)\.jpg$/.exec(s.img);
 if(m)return '<picture><source media="(max-width:860px)" srcset="assets/'+m[1]+'-400.webp 400w, assets/'+m[1]+'-560.webp 560w, assets/'+m[1]+'-720.webp 720w" sizes="92vw"><img src="assets/'+m[1]+'-400.webp" srcset="assets/'+m[1]+'-400.webp 400w, assets/'+m[1]+'-560.webp 560w, assets/'+m[1]+'-720.webp 720w" sizes="400px" '+attrs+'></picture>';
 return '<img src="'+s.img+'" '+attrs+'>';
}
function setDetailImg(im,svc){
 im.classList.remove("ld");
 var src=svc.img2,n=/^assets\/([a-z0-9-]+)\.jpg$/.exec(src);
 im.loading="eager";im.fetchPriority="high";im.sizes="(max-width:860px) 58vw, 560px";
 if(n){im.srcset=[400,560,720,960].map(function(w){return "assets/"+n[1]+"-"+w+".webp "+w+"w"}).join(", ");im.src="assets/"+n[1]+"-560.webp"}
 else{im.removeAttribute("srcset");im.src=src}
 if(im.complete&&im.naturalWidth)im.classList.add("ld");
 else if(im.decode)im.decode().then(function(){im.classList.add("ld")}).catch(function(){});
}
function svcCard(s,i){var media=s.img?cardMedia(s):'<span class="mep-panel" role="img" aria-label="'+esc(svcAlt(s))+'"><b>MEP</b><span>'+esc(t("Mechanical \u00b7 Electrical \u00b7 Plumbing"))+'</span></span>';return '<article class="card reveal"><div class="ph">'+media+'</div><div class="bd"><div class="card-top"><span class="num">'+pad(i+1)+'</span><span class="card-rule" aria-hidden="true"></span></div><h3>'+esc(svcName(s))+'</h3><p>'+esc(svcCardTxt(s))+'</p><a class="more" href="#expertise/'+s.id+'">'+esc(t("View Area of Expertise"))+'<span class="sr-only"> — '+esc(svcName(s))+(isAr()?" في قطر":" in Qatar")+'</span> <span class="arr" aria-hidden="true">\u2192</span></a></div></article>'}
/* What We Do photos: they used to be lazy + low priority, so the download
   only started when the section scrolled into view and the cards sat on
   the skeleton. Now the three home card photos are warmed (eager +
   decode) once the intro is done and the browser is idle, so they are
   already in cache before the first scroll — without competing with the
   hero image or the intro animation. Flipping the real <img> elements
   (not a separate preload link) guarantees the exact srcset candidate
   the phone picked is the one downloaded, never a duplicate. A fast
   scroller who reaches the section sooner triggers the same warm via
   the observer; a language re-render after warming stays eager. */
/* Save-Data / slow networks: no speculative warming at all, native lazy
   only, so a weak connection spends every byte on what is on screen */
var liteConn=(function(){try{var c=navigator.connection;return !!(c&&(c.saveData||/2g/.test(c.effectiveType||"")))}catch(e){return false}})();
function warmMargin(){return window.innerWidth<=860?"900px 0px":"1200px 0px"}
var homeWarmState=0,homeWarmIO=null;
function warmHomeCards(){
 homeWarmState=2;
 if(homeWarmIO){homeWarmIO.disconnect();homeWarmIO=null}
 document.querySelectorAll("#homeServices .card .ph img").forEach(function(im,i){
  im.loading="eager";
  im.fetchPriority=i===0?"high":"auto";
  if(im.decode)im.decode().catch(function(){});
 });
}
function scheduleHomeCardWarm(){
 if(liteConn)return;
 if(homeWarmState===2){warmHomeCards();return}
 if(homeWarmState===1)return;homeWarmState=1;
 var grid=document.getElementById("homeServices");
 if(grid&&"IntersectionObserver" in window){
  homeWarmIO=new IntersectionObserver(function(es){
   if(es[0].isIntersecting)warmHomeCards();
  },{rootMargin:"700px 0px"});
  homeWarmIO.observe(grid);
 }
 var delay=document.documentElement.classList.contains("am-intro")?1750:400;
 setTimeout(function(){
  if(homeWarmState===2)return;
  if("requestIdleCallback" in window)requestIdleCallback(function(){
   if(homeWarmState!==2)warmHomeCards();
  },{timeout:900});
  else setTimeout(warmHomeCards,120);
 },delay);
}
/* All other section photos (On Site, collages, band, service grids):
   warm each one when it is 900px from the viewport — eager + decode —
   so it is ready before it scrolls in, instead of starting its
   download on arrival. Native lazy thresholds shrink on fast
   connections and fetchpriority="low" delayed them further; both are
   gone for these photos. Client logos are excluded: the marquee/grid
   already build 900px ahead and each logo is a few KB. */
var nearWarmIO=null;
function armNearWarm(){
 if(liteConn||!("IntersectionObserver" in window))return;
 if(!nearWarmIO){
  nearWarmIO=new IntersectionObserver(function(es){
   es.forEach(function(en){
    if(!en.isIntersecting)return;
    nearWarmIO.unobserve(en.target);
    en.target.loading="eager";
    if(en.target.decode)en.target.decode().catch(function(){});
   });
  },{rootMargin:warmMargin()});
 }
 document.querySelectorAll(".acc img,.collage img,.detail-img img,.band .bbg img,#allServices .card .ph img,#otherServices .card .ph img").forEach(function(im){
  if(im.dataset.nw||im.complete)return;
  im.dataset.nw="1";nearWarmIO.observe(im);
 });
}
/* review presentation: compact excerpt cards, uniform height. Longer reviews
   expand in place (hover on desktop, tap/click/keyboard anywhere) to reveal
   the full real text; short quotes set large so rows stay balanced.
   Quotes stay in their original wording in both languages. */
var revSeq=0;
function revCard(r,feat){
 var cert=r[4]?'<button type="button" class="cert-view-btn" data-cert="'+r[4]+'" data-cert-title="'+esc(r[0])+'" aria-label="View the actual '+esc(r[0])+' certificate full-screen"><img src="assets/'+r[4]+'-thumb.webp" alt="Actual certificate: '+esc(r[0])+', Augustine Muhuta" width="640" height="452" loading="eager" decoding="async" draggable="false"><span class="cert-view-cta">View certificate <span aria-hidden="true">⤢</span></span></button>':"";
 return '<article class="rev reveal'+(feat?" rev-featured":"")+'">'+cert+'<h3 class="cert-name">'+esc(r[0])+'</h3><p class="rev-excerpt">'+esc(r[1])+'</p><div class="rev-foot"><div class="who">'+esc(r[3])+'</div><div class="src">'+esc(r[2])+'</div></div></article>'}
function logoAlt(name){return name}
/* Deferred rendering: first paint only builds the home service cards and the
   footer list. Client logos, home reviews, the full services grid, the client
   grid and all reviews are built when their section nears the viewport or
   their page opens, so hidden pages download no images up front. Sections
   already built re-render on language change; unbuilt ones stay unbuilt. */
var renderedParts={};
/* photos fade in over their navy ground once loaded (img.ld, set by the
   inline onload). A photo already complete from cache before its inline
   handler was parsed gets the class here, so it never sits invisible.
   No placeholder element is added: boxes are reserved by CSS, so
   nothing shifts while images load. */
function markLoadedImgs(scope){
 (scope||document).querySelectorAll(".card .ph img,.acc img")
  .forEach(function(im){if(im.complete&&im.naturalWidth)im.classList.add("ld")});
}

/* Insights: the latest article featured large on top, then a
   collapsible Topics menu (closed by default) and the list below.
   To publish, add one entry below with its category (its topic)
   and published date, plus its body in index.html keyed by slug.
   The featured pick, the Topics menu (All Insights plus every
   category with its count), the category label on the card, the
   article page and related reading, the displayed date, the
   newest-first order and the related picks (same category first)
   all follow automatically from that entry. A new topic appears
   in the menu by itself. Nothing is filed or sorted by hand. */
var ARTICLES=[
{slug:"a-deadline-is-not-a-safety-control",title:"A deadline is not a safety control",
 category:"Safety Culture",published:"2027-01-01",read:"2 min read",
 img:"ins-deadline",alt:"Safety officer in a green helmet briefing a crew beside a glass panel inside a barricaded area on a Doha construction site",
 lede:"The pressure rarely arrives as an order to be unsafe. It arrives as a question.",
 ex:"Deadline pressure arrives as small questions that ask the crew to carry a risk planning should have carried. Time pressure does not change the hazard.",
 desc:"A deadline is not a safety control. Augustine Muhuta on deadline pressure, permits, exclusion zones and protecting both the programme and the people in Qatar."},
{slug:"toolbox-talk-not-a-signature-exercise",title:"A toolbox talk is not a signature exercise",
 category:"Toolbox Talks",published:"2026-12-24",read:"3 min read",
 img:"real-night-toolbox",alt:"Augustine Muhuta in a green helmet leading a night toolbox talk with his site team",
 lede:"A signed attendance sheet proves that people were present. It does not prove that anyone understood the work.",
 ex:"A signed sheet proves people were present. It does not prove anyone understood the work, the hazards, or what to do when something changes.",
 desc:"A toolbox talk is not a signature exercise. Augustine Muhuta on briefings that start with today's task, use language the crew understands, and check that the message landed."},
{slug:"permit-to-work-paper-is-not-the-control",title:"Permit to work: the paper is not the control",
 category:"Permit to Work",published:"2026-12-24",read:"3 min read",
 img:"real-manlift",alt:"Manlift set up at night inside a coned and barricaded work area",
 lede:"A permit authorises work. It does not make the work safe. The controls written on it must be visible on site.",
 ex:"A permit authorises work. It does not make the work safe. Why controls must be verified at the workface, kept current, and closed out properly.",
 desc:"Permit to work: the paper is not the control. Augustine Muhuta on verifying controls at the workface, reviewing permits when conditions change, and proper close-out."},
{slug:"from-the-tools-to-protecting-the-team",title:"From the tools to protecting the team",
 category:"Lessons from Site",published:"2026-12-24",read:"3 min read",
 img:"real-offshore",alt:"Augustine Muhuta in work coveralls and a yellow helmet offshore at dusk",
 lede:"I worked at height before I managed safety. That experience shapes how I inspect, brief, and supervise.",
 ex:"I worked at height before I managed safety. How the tools taught me to plan, brief, and supervise with the person at the workface in mind.",
 desc:"From the tools to protecting the team. Augustine Muhuta on moving from cladding and glass fixing at height to occupational health and safety in Doha, Qatar."}];
function insDate(a){
 var m=["January","February","March","April","May","June","July","August","September","October","November","December"];
 var d=String(a.published||"").split("-");
 return d.length===3?Number(d[2])+" "+m[Number(d[1])-1]+" "+d[0]:"";}
function insNewestFirst(list){
 return list.slice().sort(function(a,b){
  return String(b.published).localeCompare(String(a.published))});}
function insCard(a,featured){
 return '<a class="ins-card'+(featured?' ins-featured':'')+' reveal" href="#insights/'+a.slug+'" aria-label="Read article: '+esc(a.title)+'">'
 +'<span class="ins-ph"><img src="assets/'+a.img+'-'+(featured?'720':'560')+'.webp" srcset="assets/'+a.img+'-400.webp 400w, assets/'+a.img+'-560.webp 560w, assets/'+a.img+'-720.webp 720w" sizes="'+(featured?'(max-width:980px) 92vw, 640px':'(max-width:980px) 92vw, 400px')+'" width="720" height="450" alt="'+esc(a.alt)+'" loading="'+(featured?'eager':'lazy')+'" decoding="async" onload="this.classList.add(\'ld\')"></span>'
 +'<span class="ins-bd">'
 +(featured?'<span class="ins-latest">Latest insight</span>':'')
 +'<span class="ins-meta">'+esc(a.category)+' · '+esc(insDate(a))+' · '+esc(a.read)+'</span>'
 +'<span class="ins-title">'+esc(a.title)+'</span>'
 +'<span class="ins-ex">'+esc(featured?(a.lede||a.ex):a.ex)+'</span>'
 +'<span class="ins-more">Read article <span class="arr" aria-hidden="true">→</span></span></span></a>'}
/* Topics menu state: "All" shows everything under the featured
   article; a topic name filters the list below to that topic. */
var insTopic="All",insBuilt=false;
function insTopics(all){
 var counts={},order=[];
 all.forEach(function(a){
  if(!(a.category in counts)){counts[a.category]=0;order.push(a.category)}
  counts[a.category]++});
 return [{name:"All Insights",topic:"All",count:all.length}]
  .concat(order.map(function(c){return{name:c,topic:c,count:counts[c]}}));}
function renderInsList(animate){
 var all=insNewestFirst(ARTICLES);
 var g=document.getElementById("insightsGrid");if(!g)return;
 var list=insTopic==="All"?all.slice(1)
  :all.filter(function(a){return a.category===insTopic});
 g.innerHTML=list.length?list.map(function(a){return insCard(a)}).join("")
  :'<p class="ins-empty">No insights in this topic yet.</p>';
 if(animate&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  g.classList.remove("ins-fade");void g.offsetWidth;g.classList.add("ins-fade");}
 var feat=document.getElementById("insightsFeatured");
 if(feat)feat.style.display=insTopic==="All"?"":"none";
 var c=document.getElementById("insCount");
 if(c)c.textContent=insTopic==="All"
  ?"All Insights · "+all.length+(all.length===1?" article":" articles")
  :insTopic+" · "+list.length+(list.length===1?" article":" articles");}
function bindInsTopics(all){
 var wrap=document.getElementById("insTopics"),
     btn=document.getElementById("insTopicsBtn"),
     list=document.getElementById("insTopicsList"),
     cur=document.getElementById("insTopicsCur");
 if(!wrap||!btn||!list)return;
 list.innerHTML=insTopics(all).map(function(t){
  return '<button type="button" class="ins-topic'+(t.topic===insTopic?' is-on':'')
   +'" data-topic="'+esc(t.topic)+'" aria-pressed="'+(t.topic===insTopic)+'">'
   +'<span>'+esc(t.name)+'</span><span class="ins-topic-n">'+t.count+'</span></button>'
 }).join("");
 function setOpen(open){
  wrap.classList.toggle("is-open",open);
  btn.setAttribute("aria-expanded",String(open));}
 btn.addEventListener("click",function(){
  setOpen(!wrap.classList.contains("is-open"));});
 list.addEventListener("click",function(e){
  var b=e.target.closest(".ins-topic");if(!b)return;
  insTopic=b.getAttribute("data-topic");
  list.querySelectorAll(".ins-topic").forEach(function(x){
   var on=x===b;x.classList.toggle("is-on",on);
   x.setAttribute("aria-pressed",String(on));});
  if(cur)cur.textContent=insTopic==="All"?"All Insights":insTopic;
  setOpen(false);renderInsList(true);btn.focus();});
 wrap.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&wrap.classList.contains("is-open")){
   setOpen(false);btn.focus();}});
 document.addEventListener("click",function(e){
  if(wrap.classList.contains("is-open")&&!wrap.contains(e.target))setOpen(false);});}
function renderInsights(){
 var all=insNewestFirst(ARTICLES);
 if(!insBuilt){
  insBuilt=true;
  var f=document.getElementById("insightsFeatured");
  if(f&&all.length)f.innerHTML=insCard(all[0],true);
  bindInsTopics(all);renderInsList(false);}
 var h=document.getElementById("homeInsights");
 if(h&&!h.children.length)h.innerHTML=all.slice(0,3).map(function(a){return insCard(a)}).join("");}
function renderRelated(slug){
 var g=document.getElementById("relatedGrid");if(!g)return;
 var cur=ARTICLES.filter(function(a){return a.slug===slug})[0];
 var others=insNewestFirst(ARTICLES.filter(function(a){return a.slug!==slug}));
 /* same category first, then the rest, newest first within each */
 if(cur)others.sort(function(a,b){
  return (b.category===cur.category)-(a.category===cur.category)});
 g.innerHTML=others.slice(0,2).map(function(a){return insCard(a)}).join("");}

function renderDynamic(forceView,forceHome){
 /* home cards + footer build once (and on language change). Rebuilding
    them when the marquee/reviews deferred-build landed reset the card
    photos and re-decoded them mid-scroll. */
 if(!renderedParts.home||forceHome){renderedParts.home=1;
  document.getElementById("homeServices").innerHTML=SERVICES.slice(0,3).map(svcCard).join("");
  scheduleHomeCardWarm();
  document.getElementById("footServices").innerHTML=SERVICES.map(function(s){return '<li><a href="#expertise/'+s.id+'">'+esc(svcName(s))+'</a></li>'}).join("");renderInsights();}
 armNearWarm();
 if(renderedParts.allServices||forceView==="services"){renderedParts.allServices=1;
  document.getElementById("allServices").innerHTML=SERVICES.map(svcCard).join("");}
 if(renderedParts.marquee&&!renderedParts.marqueeBuilt){renderedParts.marqueeBuilt=1;
  var clSet=function(dupe){return CLIENTS.map(function(c){return '<div class="cl"'+(dupe?' aria-hidden="true"':"")+'><span class="cl-name">'+esc(c[1])+'</span></div>'}).join("")};
  var mqEl=document.getElementById("marquee");
  mqEl.innerHTML=clSet(false)+clSet(true)+clSet(true);}
 if(renderedParts.clientGrid||forceView==="clients"){renderedParts.clientGrid=1;
  document.getElementById("clientGrid").innerHTML=CLIENTS.map(function(c){var media=c[0]?'<img src="assets/'+c[0]+'-960.webp" srcset="assets/'+c[0]+'-560.webp 560w, assets/'+c[0]+'-960.webp 960w, assets/'+c[0]+'-1400.webp 1400w" sizes="(max-width:860px) 92vw, 400px" alt="'+esc(c[5]||(c[1]+" in Doha, Qatar"))+'"'+(c[6]?' style="object-position:'+c[6]+'"':"")+' width="560" height="373" loading="lazy" decoding="async" fetchpriority="low">':'<div class="case-type" aria-hidden="true"><span class="case-type-k">'+esc(c[7]||"Project Experience")+'</span><span class="case-type-rule"></span><span class="case-type-n">'+esc(c[1])+'</span></div>';var strip=(c[8]&&c[8].length)?'<div class="case-strip" style="grid-template-columns:repeat('+c[8].length+',1fr)">'+c[8].map(function(g){var gw=({'svc-hse2':960,'proj-tower3-officer':960,'proj-shamoukh-tower':960})[g[0]]||800;return '<img src="assets/'+g[0]+'-'+gw+'.webp" srcset="assets/'+g[0]+'-560.webp 560w, assets/'+g[0]+'-'+gw+'.webp '+gw+'w" sizes="(max-width:860px) 46vw, 200px" alt="'+esc(g[1])+'" width="560" height="373" loading="lazy" decoding="async" fetchpriority="low">'}).join("")+'</div>':"";return '<figure class="reveal'+(c[0]?"":" case-text")+'" tabindex="0">'+media+strip+'<figcaption>'+(c[0]?'<b>'+esc(c[1])+'</b>':"")+(c[2]&&c[2]!=='Project Site'?'<p class="case-role"><strong>'+esc(c[2])+'</strong></p>':'')+'<p>'+esc(c[3])+'</p>'+(c[4]?'<p class="case-role"><strong>My role and safety focus:</strong> '+esc(c[4])+'</p>':"")+'</figcaption></figure>'}).join("");}
 if(renderedParts.homeReviews&&!renderedParts.homeReviewsBuilt){renderedParts.homeReviewsBuilt=1;
  var hr=document.getElementById("homeReviews");
  hr.innerHTML='<aside class="rev-panel reveal" aria-label="Certification summary"><span class="rp-k">Certifications</span><div class="rp-score">6<i aria-hidden="true">✓</i></div><div class="stars" aria-label="NEBOSH and IOSH qualified">NEBOSH · IOSH</div><p>Internationally recognised qualifications, supported by current site training valid until June 2028.</p></aside>'+revCard(REVIEWS[0],true)+'<details class="more-rev"><summary>View two further certifications</summary><div class="rev-grid">'+REVIEWS.slice(1,3).map(function(r){return revCard(r)}).join("")+"</div></details>";
  bindReviews(hr);}
 if(renderedParts.allReviews||forceView==="reviews"){renderedParts.allReviews=1;
  var ar=document.getElementById("allReviews");
  ar.innerHTML=REVIEWS.map(function(r){return revCard(r)}).join("");
  bindReviews(ar);}
 markLoadedImgs(document);
}
function ensureViewContent(view){
 if(view==="services"||view==="clients"||view==="reviews")renderDynamic(view);
 if(view==="insights"||view==="insight")renderInsights();
}
var deferredHomeArmed=false;
function armDeferredHome(){
 if(deferredHomeArmed)return;deferredHomeArmed=true;
 var jobs=[["marquee","marqWrap"],["homeReviews","homeReviews"]];
 function build(part){if(!renderedParts[part]){renderedParts[part]=1;renderDynamic();
  if(typeof collectScrub==="function"){collectScrub();onScrollFx(true)}}}
 if("IntersectionObserver" in window){
  jobs.forEach(function(j){
   var el=document.getElementById(j[1]);if(!el)return;
   var io=new IntersectionObserver(function(es){es.forEach(function(en){
    if(en.isIntersecting){io.disconnect();build(j[0])}})},{rootMargin:warmMargin()});
   io.observe(el);});
 }else{
  setTimeout(function(){jobs.forEach(function(j){build(j[0])})},1200);
 }
}
/* expand interaction: hover opens on fine pointers, click/tap/keyboard pins
   it open, opening one closes the others; height animates, never jumps */
function bindReviews(scope){
 var canHover=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
 function setOpen(card,open){var btn=card.querySelector(".rev-toggle");
  card.classList.toggle("open",open);
  btn.setAttribute("aria-expanded",open?"true":"false");
  btn.firstChild.textContent=(open?t("Show less"):t("Read full review"))+" "}
 function closeOthers(current){document.querySelectorAll(".rev-expandable.open").forEach(function(c){
  if(c!==current){delete c.dataset.pinned;setOpen(c,false)}})}
 (scope||document).querySelectorAll(".rev-expandable").forEach(function(card){
  card.addEventListener("click",function(){
   if(card.classList.contains("open")&&card.dataset.pinned){delete card.dataset.pinned;setOpen(card,false)}
   else if(card.classList.contains("open")){card.dataset.pinned="1"}
   else{closeOthers(card);card.dataset.pinned="1";setOpen(card,true)}
  });
  if(canHover){
   var openT=null,closeT=null;
   card.addEventListener("mouseenter",function(){
    clearTimeout(closeT);
    if(!card.classList.contains("open"))openT=setTimeout(function(){closeOthers(card);setOpen(card,true)},80)});
   card.addEventListener("mouseleave",function(){
    clearTimeout(openT);
    if(!card.dataset.pinned)closeT=setTimeout(function(){setOpen(card,false)},140)});
  }
 });
}
renderDynamic();armDeferredHome();
/* routing + per-page SEO metadata (title, description, canonical,
   hreflang, Open Graph) in the active language. Clean paths
   (/services/, /ar/services/...) work when hosted with an SPA fallback;
   hash routes use ?lang=ar. */
var VIEWS=["home","about","services","service","clients","reviews","contact","privacy","terms","insights","insight"];
var TITLES={home:"Augustine Muhuta | Occupational Health and Safety Officer in Doha, Qatar",about:"About Augustine Muhuta | Occupational Health and Safety Officer, Doha",services:"Areas of Expertise | HSE Inspections, Permits and Risk Assessment in Qatar",clients:"Experience | Safety Officer Projects in Doha, Qatar",reviews:"Certifications | NEBOSH IGC and IOSH Managing Safely",contact:"Contact Augustine Muhuta | HSE Officer in Doha, Qatar",privacy:"Privacy Policy | Augustine Muhuta",terms:"Terms of Use | Augustine Muhuta",insights:"Insights | Practical HSE Notes from Site in Qatar",insight:"HSE Insights | Augustine Muhuta"};
var DESCS={home:"Augustine Muhuta is an Occupational Health and Safety Officer in Doha, Qatar, qualified through NEBOSH IGC and IOSH Managing Safely. He inspects live work areas, verifies permits to work, prepares risk assessments and briefs crews on high-risk construction and facade work.",about:"About Augustine Muhuta, Occupational Health and Safety Officer in Doha, Qatar, with a facade, cladding and glazing trade background.",services:"HSE and occupational health and safety expertise in Qatar: safety inspections and compliance, permit-to-work coordination, risk assessment and job safety analysis, toolbox talks and inductions, work at height, lifting, excavation and high-risk operations.",clients:"Safety officer and trade project experience in Qatar, with photographed project work at Qatar Airways Tower 3, Al Shamoukh Tower, QIB Towers and QIB Bank Street.",reviews:"Augustine Muhuta’s NEBOSH International General Certificate, IOSH Managing Safely and current site safety training, including work at height, first aid and fire warden.",contact:"Contact Augustine Muhuta, Occupational Health and Safety Officer in Doha, Qatar, through WhatsApp, email, LinkedIn, Facebook or Instagram.",privacy:"The privacy policy for the Augustine Muhuta website.",terms:"The terms of use for the Augustine Muhuta website.",insights:"HSE insights from Augustine Muhuta, Occupational Health and Safety Officer in Doha, Qatar: toolbox talks, permit to work and lessons from site.",insight:"HSE insights from Augustine Muhuta, Occupational Health and Safety Officer in Doha, Qatar."};
/* per-service search intent: unique title + description per service page
   (Arabic equivalents live in the Arabic pack as seoT/seoD) */
var SEO_SVC={
"hse-supervision":{t:"HSE Inspections and Supervision in Qatar | Augustine Muhuta",d:"Daily HSE inspections, hazard identification, incident investigation and compliance monitoring on construction sites in Doha and across Qatar."},
"permit-to-work":{t:"Permit to Work Coordination in Qatar | Augustine Muhuta",d:"Permit to work verification, checking and tracking for high-risk construction activities in Qatar."},
"risk-assessment-jsa":{t:"Risk Assessment & JSA in Qatar | Augustine Muhuta",d:"Task-by-task job safety analysis and risk assessment for construction activities in Qatar, including lifting, excavation, MEWP and work at height."},
"toolbox-talks":{t:"Toolbox Talks and Safety Inductions | Augustine Muhuta, Doha",d:"Daily toolbox talks and safety inductions for construction crews in Qatar, delivered in language workers understand."},
"work-at-height":{t:"Work at Height and Access Equipment Safety in Qatar | Augustine Muhuta",d:"Harness, anchor, scaffold, MEWP, cradle and rescue checks for work at height on construction sites in Qatar."},
"high-risk-operations":{t:"Lifting, Excavation and High-Risk Operations in Qatar | Augustine Muhuta",d:"Supervision of lifting operations, excavation, heavy panel handling, fire safety and emergency preparedness on construction sites in Qatar."}};
/* related services: relevant internal links instead of the first three */
var RELATED={
"hse-supervision":["permit-to-work","risk-assessment-jsa","work-at-height"],
"permit-to-work":["risk-assessment-jsa","hse-supervision","toolbox-talks"],
"risk-assessment-jsa":["permit-to-work","work-at-height","high-risk-operations"],
"toolbox-talks":["hse-supervision","permit-to-work","work-at-height"],
"work-at-height":["high-risk-operations","risk-assessment-jsa","hse-supervision"],
"high-risk-operations":["work-at-height","risk-assessment-jsa","permit-to-work"]};
/* FAQ structured data mirrors the visible Questions section, per language */
var FAQ_SEO={en:[
["What is your current role?","I am an Occupational Health and Safety Officer based in Doha, Qatar, in post since November 2025. I inspect live work areas, verify permits, prepare risk assessments, brief crews and investigate incidents across assigned projects."],
["What kind of work do you supervise?","High-risk construction and maintenance work, with particular depth in facade, cladding, glazing and glass replacement. My routine covers work at height, lifting operations, excavation, MEWP and scaffold safety, fire safety and emergency preparedness."],
["What qualifications do you hold?","NEBOSH International General Certificate and IOSH Managing Safely, with additional training as a safety officer, in work at height, first aid and CPR, and fire warden duties. The site training certificates are valid until June 2028."],
["Where have you worked?","Photographed project work in Qatar includes Qatar Airways Tower 3, Al Shamoukh Tower, QIB Towers and QIB Bank Street, alongside further assigned projects across Doha that are described in my CV."],
["What languages do you work in?","English professionally, and communicable Hindi when briefing site crews."],
["How may I contact you?","Through LinkedIn, WhatsApp, email, Facebook or Instagram on the contact page. I reply personally."]],ar:[]};
var PATHS={home:"",about:"about/",services:"expertise/",clients:"experience/",reviews:"certifications/",contact:"contact/",privacy:"privacy/",terms:"terms/",insights:"insights/",insight:"insights/"};
function setMeta(sel,attr,val){var el=document.querySelector(sel);if(el)el.setAttribute(attr,val)}
/* Per-page social meta + structured data, prepared for the intended
   domain https://augustinemuhuta.com/ (not yet confirmed purchased
   or connected; www redirects to the apex at launch). Canonical and
   og:url use the clean path for each view, matching the paths the
   router already accepts on a host with an SPA fallback. The
   Person/WebSite graph is
   static in index.html (#siteLd); this adds the page-level node:
   ProfilePage at home, Article for Insights, WebPage elsewhere,
   plus breadcrumbs and the visible FAQ on the home page. */
function updateMeta(view,svc,art){
 var seo=view==="service"&&svc?SEO_SVC[svc.id]:(art?{t:art.title+" | Augustine Muhuta",d:art.desc}:null);
 var desc=seo&&seo.d?seo.d:(DESCS[view]||DESCS.home);
 var BASE="https://augustinemuhuta.com";
 var path=art?"/insights/"+art.slug+"/"
  :view==="home"?"/"
  :view==="service"&&svc?"/expertise/"+svc.id+"/"
  :"/"+(PATHS[view]||view+"/");
 var pageUrl=BASE+path;
 var canon=document.getElementById("canonicalLink");
 if(canon)canon.setAttribute("href",pageUrl);
 setMeta('meta[property="og:url"]',"content",pageUrl);
 document.title=seo&&seo.t?seo.t:(TITLES[view]||TITLES.home);
 setMeta('meta[name="description"]',"content",desc);
 setMeta('meta[property="og:title"]',"content",document.title);
 setMeta('meta[property="og:description"]',"content",desc);
 setMeta('meta[property="og:type"]',"content",art?"article":(view==="home"||view==="about"?"profile":"website"));
 setMeta('meta[name="twitter:title"]',"content",document.title);
 setMeta('meta[name="twitter:description"]',"content",desc);
 var img="assets/hero-approved2-laptop-1920.webp",
     imgAlt="Augustine Muhuta, Occupational Health and Safety Officer, Doha, Qatar";
 if(art){img="assets/"+art.img+"-1280.webp";imgAlt=art.alt}
 else if(view==="service"&&svc&&svc.img2){
  var sm=/^assets\/([a-z0-9-]+)\.jpg$/.exec(svc.img2);
  if(sm)img="assets/"+sm[1]+"-960.webp";imgAlt=svcAlt(svc)}
 setMeta('meta[property="og:image"]',"content",BASE+"/"+img);
 var ogW=document.querySelector('meta[property="og:image:width"]'),
     ogH=document.querySelector('meta[property="og:image:height"]');
 if(img.indexOf("hero-approved2")>-1){
  if(!ogW){ogW=document.createElement("meta");ogW.setAttribute("property","og:image:width");document.head.appendChild(ogW)}
  if(!ogH){ogH=document.createElement("meta");ogH.setAttribute("property","og:image:height");document.head.appendChild(ogH)}
  ogW.setAttribute("content","1920");ogH.setAttribute("content","1080")}
 else{if(ogW)ogW.remove();if(ogH)ogH.remove()}
 setMeta('meta[property="og:image:alt"]',"content",imgAlt);
 setMeta('meta[name="twitter:image"]',"content",BASE+"/"+img);
 setMeta('meta[name="twitter:image:alt"]',"content",imgAlt);
 var ld=document.getElementById("routeLd");if(!ld)return;
 var person={"@id":BASE+"/#augustine-muhuta"},graph=[];
 if(art){
  graph.push({"@type":"Article","headline":art.title,"description":art.desc,
   "image":BASE+"/"+img,"author":person,"publisher":person,"inLanguage":"en",
   "mainEntityOfPage":pageUrl,
   "datePublished":art.published,"articleSection":art.category,
   "about":["Occupational health and safety","HSE","Qatar"]});
  graph.push({"@type":"BreadcrumbList","itemListElement":[
   {"@type":"ListItem","position":1,"name":"Home","item":BASE+"/"},
   {"@type":"ListItem","position":2,"name":"Insights","item":BASE+"/insights/"},
   {"@type":"ListItem","position":3,"name":art.title,"item":pageUrl}]});
 }else if(view==="home"){
  graph.push({"@type":"ProfilePage","name":document.title,"description":desc,
   "url":pageUrl,"inLanguage":"en","isPartOf":{"@id":BASE+"/#website"},"mainEntity":person,
   "about":["Occupational health and safety officer","HSE","OHSE","Permit to work","Doha","Qatar"]});
  if(FAQ_SEO.en&&FAQ_SEO.en.length)graph.push({"@type":"FAQPage",
   "mainEntity":FAQ_SEO.en.map(function(q){return{"@type":"Question","name":q[0],
    "acceptedAnswer":{"@type":"Answer","text":q[1]}}})});
 }else{
  graph.push({"@type":view==="about"?"ProfilePage":"WebPage","name":document.title,
   "description":desc,"url":pageUrl,"inLanguage":"en",
   "isPartOf":{"@id":BASE+"/#website"},"about":person});
  var crumbName={about:"About",services:"Areas of Expertise",service:svc?svcName(svc):"Expertise",
   clients:"Experience",reviews:"Certifications",contact:"Contact",privacy:"Privacy Policy",
   terms:"Terms of Use",insights:"Insights"}[view];
  if(crumbName)graph.push({"@type":"BreadcrumbList","itemListElement":[
   {"@type":"ListItem","position":1,"name":"Home","item":BASE+"/"},
   {"@type":"ListItem","position":2,"name":crumbName,"item":pageUrl}]});
 }
 ld.textContent=JSON.stringify({"@context":"https://schema.org","@graph":graph});
}
var homeActive=true;
/* page text entrance (ROOTS): opening an inner/detail page via nav,
   buttons or service cards used to show its text completely static --
   the heading masks settle at load while those views are hidden, and
   scroll-reveal blocks stay revealed on repeat visits. Now the text
   already on screen (breadcrumb, title, intro, headings, body, lists,
   labels) rises in gently with a short stagger, same family as the
   hero but subtler, and replays on every open including back/repeat
   navigation. Transform/opacity only, fill backwards so nothing is
   left held invisible and hover transforms are untouched afterwards.
   The home hero and anything below the fold are left
   to their existing systems; reduced motion gets the text instantly. */
function pageTextIn(view){
 var root=document.getElementById("view-"+view);
 if(!root)return;
 root.classList.remove("page-in");
 root.querySelectorAll(".t-in").forEach(function(el){el.classList.remove("t-in")});
 if(view==="home"||reduced)return;
 /* inner-page title: replay the heading line-mask on every open
    (it settled unseen at load while the view was hidden), instead
    of the plain rise. The service title is not line-split, so it
    keeps the rise below. */
 var ph1=root.querySelector(".phero h1");
 var maskH1=(ph1&&ph1.querySelector(".hline"))?ph1:null;
 if(maskH1){
  maskH1.classList.remove("lines-in","lines-settled");
  void maskH1.offsetWidth;/* commit the masked start state */
 }
 var vh=window.innerHeight||800,els=[];
 root.querySelectorAll(".phero .crumb,.phero h1,.phero .lede,.eyebrow,h2,h3,p,li,summary,figcaption,.ccard .k,.tab-stage,.svc-meta,.note,.rh-stat").forEach(function(el){
  if(els.length>=18)return;
  if(el.closest("form"))return;
  if(maskH1&&el===maskH1)return;/* mask carries the title in */
  /* a scroll-reveal ancestor that is animating right now already
     carries this text in; one revealed on an earlier visit is static,
     so its text joins the page entrance instead */
  var rv=el.closest(".reveal");
  if(rv&&!rv.classList.contains("in"))return;
  if(!el.textContent.trim())return;
  var r=el.getBoundingClientRect();
  if(r.height>0&&r.bottom>0&&r.top<vh*1.02)els.push(el);
 });
 if(maskH1)requestAnimationFrame(function(){
  maskH1.classList.add("lines-in")});
 if(!els.length)return;
 els.forEach(function(el,i){
  el.style.setProperty("--ti",Math.min(i,6));
  el.classList.add("t-in")});
 void root.offsetWidth;/* restart cleanly on repeat/back opens */
 root.classList.add("page-in");
}
/* navy route ground (ROOTS no-flash fix, phone and laptop): the
   page-open animations themselves are untouched -- the incoming
   view still fades exactly as before -- but for the length of that
   fade the body ground behind it is the navy every page opens
   with, instead of light bone. That bone showing through the
   translucent/rasterising view was the white flash. The ground is
   set in the tap's own frame (before the hash route's heavier
   work) and restored once the view is settled and opaque, under
   its navy header section, so the restore is invisible and bone
   sections below keep their colour. Initial load and language
   re-renders never trigger it; a safety timer restores the ground
   even if a tap somehow never becomes a route change. */
var routeNavyTimer=null;
function routeNavyOn(dest){
 var light=dest&&dest!=="home";
 document.body.classList.toggle("route-light",!!light);
 document.body.classList.toggle("route-navy",!light);
 clearTimeout(routeNavyTimer);
 routeNavyTimer=setTimeout(routeNavyOff,1600);
 return true}
function routeNavyOff(){
 clearTimeout(routeNavyTimer);
 document.body.classList.remove("route-navy","route-light")}
function routeNavySettle(){
 /* restore after the existing view fade: .45s phone, .65s laptop */
 clearTimeout(routeNavyTimer);
 routeNavyTimer=setTimeout(routeNavyOff,320)}
/* tap on any page link (menu, buttons, cards, footer): navy ground
   + menu close land in the tap's own frame. Same-page and in-page
   glide links keep their own behaviour. */
/* Scroll memory (usability check): a fresh navigation (menu, card,
   button) opens at the top as before, but returning — browser or
   Backspace back/forward, a breadcrumb, or All Insights at the end
   of an article — puts the reader back where they were on that
   page or article. Positions are remembered per hash for the
   session only; nothing is stored beyond the existing refresh
   scroll flag. */
var scrollByHash={},currentHashKey=location.hash||"#home",pendingNav=null;
function rememberScroll(){scrollByHash[currentHashKey]=Math.round(window.scrollY)}
document.addEventListener("click",function(e){
 if(!e.target.closest)return;
 var a=e.target.closest('a[href^="#"]');
 if(!a||a.hasAttribute("data-glide"))return;
 var href=a.getAttribute("href");
 if(!href||href===(location.hash||"#home"))return;
 var v=href.slice(1).split("?")[0].split("/")[0];
 if(["expertise","experience","certifications"].indexOf(v)<0&&VIEWS.indexOf(v)<0)return;
 pendingNav={href:href,
  fresh:!(a.closest(".crumb")||a.closest(".ins-end-btns")),at:Date.now()};
 rememberScroll();
 if(routeNavyOn(v)){
  /* keep the approved origin-aware shrink: the white panel glides
     back into the burger while the new page paints beneath,
     instead of vanishing in one frame */
  var nav=document.getElementById("mainNav");
  if(nav&&nav.classList.contains("open")){
   nav.classList.remove("open");nav.classList.add("closing");
   setTimeout(function(){nav.classList.remove("closing")},320)}
  var b=document.getElementById("burger");
  if(b)b.setAttribute("aria-expanded","false")}},true);
function route(keepScroll,initial,restoreY){
 var veiled=(!initial&&!keepScroll)?routeNavyOn((location.hash||"").slice(1).split("/")[0]||"home"):false;
 var h=(location.hash||"").slice(1),parts=h.split("?"),path=parts[0],qs=parts[1]||"";
 if(!path){
  /* hosted clean URL, e.g. /ar/services/cladding-work/ */
  var segP=location.pathname.split("/").filter(Boolean);
  if(segP[0]==="ar")segP.shift();
  if((segP[0]==="expertise"||segP[0]==="services")&&segP[1])path="service/"+segP[1];
  else if(segP[0]==="insights"&&segP[1])path="insights/"+segP[1];
  else path=segP[0]||"home";
 }
 var seg=path.split("/"),view=seg[0]||"home";
 /* renamed routes (ROOTS): hashes match page names; old hashes alias */
 var ALIAS={expertise:"services",experience:"clients",certifications:"reviews"};
 var OLDHASH={services:"expertise",clients:"experience",reviews:"certifications",service:"expertise"};
 if(ALIAS[view]){view=seg[1]&&view==="expertise"?"service":ALIAS[view]}
 else if(OLDHASH[view]&&location.hash){
  try{history.replaceState(null,"","#"+OLDHASH[view]+(seg[1]?"/"+seg[1]:"")+(qs?"?"+qs:""))}catch(e){}
  if(view==="service"){}else view=ALIAS[OLDHASH[view]]}
 if(view==="quote")view="contact"; /* old message-page links land on Contact */
 if(VIEWS.indexOf(view)<0)view="home";
 var art=null;
 if(view==="insight"){view="insights";seg=["insights",seg[1]||""]}
 if(view==="insights"&&seg[1]){
  ARTICLES.forEach(function(x){if(x.slug===seg[1])art=x});
  if(art){
   view="insight";
   document.getElementById("insTitle").textContent=art.title;
   document.getElementById("insLede").textContent=art.lede;
   document.getElementById("insByline").textContent=art.category+" · By Augustine Muhuta · "+insDate(art)+" · "+art.read;
   document.querySelectorAll(".ins-article").forEach(function(el){
    el.hidden=el.getAttribute("data-slug")!==art.slug});
   renderRelated(art.slug);
  }
 }
 var svc=null;
 if(view==="service"){
  SERVICES.forEach(function(x){if(x.id===seg[1])svc=x});
  if(!svc){view="services"}else{
   document.getElementById("svcTitle").innerHTML=esc(svcName(svc))+'<span class="sr-only"> in Qatar</span>';
   document.getElementById("svcCrumb").textContent=svcName(svc);
   document.getElementById("svcShort").textContent=svcShort(svc);
   document.getElementById("svcBody").textContent=svcBody(svc);
   document.getElementById("svcMeta").innerHTML="<div><span>"+esc(t("Area of Expertise"))+"</span><b>"+pad(SERVICES.indexOf(svc)+1)+"</b></div><div><span>"+esc(t("Location"))+"</span><b>"+esc(t("Doha and across Qatar"))+"</b></div><div><span>"+esc(t("Enquiries"))+"</span><b>"+esc(t("Contact"))+"</b></div>";
   var panel=document.getElementById("svcPanel"),im=document.getElementById("svcImg");
   if(!im){im=document.createElement("img");im.id="svcImg";im.alt="Site safety work in Qatar";im.width=1000;im.height=563;im.decoding="async";im.loading="eager";im.fetchPriority="high";
    im.onload=function(){im.classList.add("ld")};im.onerror=function(){im.classList.add("ld")};
    panel.parentNode.insertBefore(im,panel)}
   if(svc.img2){im.style.display="";panel.hidden=true;setDetailImg(im,svc);im.alt=svcAlt(svc);document.getElementById("svcPhotoNote").textContent=""}else{im.style.display="none";panel.hidden=false;document.getElementById("svcPhotoNote").textContent=""}
   document.getElementById("svcKeys").innerHTML=svcKeys(svc).map(function(k){return "<li>"+esc(k)+"</li>"}).join("");
   document.getElementById("otherServices").innerHTML=(RELATED[svc.id]||[]).map(function(id){var x=SERVICES.filter(function(y){return y.id===id})[0];return x?svcCard(x,SERVICES.indexOf(x)):""}).join("");
   markLoadedImgs(document.getElementById("otherServices"));
  }
 }
 updateMeta(view,svc,art);
 if(!initial)document.documentElement.classList.remove("first-load");
 VIEWS.forEach(function(v){document.getElementById("view-"+v).classList.toggle("active",v===view)});
 document.querySelectorAll("nav.main a").forEach(function(a){
  var on=a.getAttribute("data-nav")==={services:"expertise",clients:"experience",reviews:"certifications"}[view]||a.getAttribute("data-nav")===view||(view==="service"&&a.getAttribute("data-nav")==="expertise")||(view==="insight"&&a.getAttribute("data-nav")==="insights");
  if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 var navPill=document.querySelector(".nav .btn");
 if(navPill){if(view==="contact")navPill.setAttribute("aria-current","page");
  else navPill.removeAttribute("aria-current")}
 document.body.setAttribute("data-view",view);
 document.documentElement.className=document.documentElement.className.replace(/\bv-[a-z]+\b/g,"").trim();
 document.documentElement.classList.add("v-"+view);
 document.getElementById("mainNav").classList.remove("open");
 var b=document.getElementById("burger");b.setAttribute("aria-expanded","false");
 setLangUI();
 /* full-document text walk only on a language change, not every nav click;
    dynamic blocks are built already-translated via t()/svcName() */
 syncLangUrl();
 ensureViewContent(view);
 if(window.__amTabPill)window.__amTabPill(view==="about");
 homeActive=view==="home";
 if(!keepScroll){cancelGlide();
  var restored=false;
  if(initial){try{var sv=JSON.parse(sessionStorage.getItem("am-scroll")||"null");
   if(sv&&sv.y>40&&(sv.h===(location.hash||"#home")||(sv.h==="#home"&&!location.hash))){
    window.scrollTo(0,sv.y);restored=true;window.__amRestored=true;
    scrollByHash[currentHashKey]=sv.y}}catch(e){}}
  else if(typeof restoreY==="number"){
   window.__amRouteHoldUntil=0;window.__amUserScrolledAt=0;
   window.scrollTo(0,restoreY);restored=true;
   requestAnimationFrame(function(){
    if(!window.__amUserScrolledAt&&Math.abs(window.scrollY-restoreY)>2)
     window.scrollTo(0,restoreY)});}
  if(!restored){window.scrollTo(0,0);
   /* destination page loads from its very top: re-assert after the
      view fade/layout settles so nothing (focus scroll, late image
      layout, hover-centring) leaves it mid-section */
   window.__amRouteHoldUntil=performance.now()+1400;window.__amUserScrolledAt=0;
   requestAnimationFrame(function(){if(window.scrollY!==0&&performance.now()<window.__amRouteHoldUntil)window.scrollTo(0,0)});
   setTimeout(function(){if(performance.now()<window.__amRouteHoldUntil&&window.scrollY>2&&!window.__amUserScrolledAt&&!glideRaf)window.scrollTo(0,0)},420);}
  smoothY=window.scrollY}
 initReveal();pageTextIn(view);armNearWarm();collectScrub();requestAnimationFrame(function(){onScrollFx(true)});
 if(veiled)routeNavySettle();
 if(window.__fpDots)window.__fpDots.hidden=view!=="home";
 var ae=document.activeElement;
 if(ae&&ae!==document.body&&ae.closest&&
    (ae.closest(".view:not(.active)")||
     (window.innerWidth<=860&&ae.closest("#mainNav")))){
  var mainEl=document.getElementById("main");
  if(mainEl)try{mainEl.focus({preventScroll:true})}catch(e){}}
}
window.addEventListener("hashchange",function(){
 rememberScroll();
 var target=location.hash||"#home";
 var fresh=!!(pendingNav&&pendingNav.href===target&&pendingNav.fresh
  &&Date.now()-pendingNav.at<1500);
 pendingNav=null;
 var restoreY=fresh?null:(target in scrollByHash?scrollByHash[target]:null);
 currentHashKey=target;
 route(false,false,restoreY);});
["wheel","touchmove"].forEach(function(ev){window.addEventListener(ev,function(){window.__amUserScrolledAt=performance.now()},{passive:true})});
window.addEventListener("keydown",function(e){if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].indexOf(e.key)>-1)window.__amUserScrolledAt=performance.now()},{passive:true});
/* header, burger, tabs, gallery, marquee */
var hdr=document.getElementById("siteHeader");
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var heroBg=document.getElementById("heroBg"),ticking=false;
var prog=document.getElementById("progress");
var bandBg=document.querySelector("[data-band]");
var heroInner=document.querySelector(".hero .inner");
var heroWords=Array.prototype.slice.call(document.querySelectorAll(".hero h1 .ln"));
var ctaGiant=document.querySelector(".cta-giant");
var bandSec=document.querySelector(".band");
var bandWrap=bandSec?bandSec.querySelector(".wrap"):null;
var waFloat=document.querySelector(".wa-float");
var scrubItems=[],fx=null,lastY=-1,lastP=-1,smoothY=window.scrollY,fxRaf=0,lastFxT=0,lastProg=-1,lastHdr=null,wordsReset=false;
function isPhone(){return window.innerWidth<=860}
function docBox(el){if(!el||!el.offsetParent)return null;var r=el.getBoundingClientRect();
 return{top:r.top+window.scrollY,height:r.height,left:r.left,width:r.width}}
/* measure once per route/resize/load; the scroll handler itself never reads layout,
   so laptop scrolling does no getBoundingClientRect thrash between style writes */
function collectScrub(){
 /* service-card photos are deliberately not scrubbed: a uniform crop that never
    shifts reads neater, and fewer transformed images keeps scroll smooth */
 /* On Site (.acc) photos are excluded: their transform belongs to the hover zoom */
 /* ROOTS 2026-12-31: content photos are static, no parallax scrub */
 scrubItems=[];
 fx={max:Math.max(0,document.documentElement.scrollHeight-window.innerHeight),
  band:docBox(bandSec)};
 lastY=-1;lastP=-1;smoothY=window.scrollY;
}
function clamp01(v){return Math.max(0,Math.min(1,v))}
function onScrollFx(force){
 var y=window.scrollY,vh=window.innerHeight,iw=window.innerWidth;
 if(y===lastY&&!force)return;lastY=y;
 if(!fx)collectScrub();
 if(reduced)smoothY=y;
 var sy=smoothY;
 var pv=fx.max>0?Math.min(y/fx.max,1):0;
 if(prog&&Math.abs(pv-lastProg)>0.001){lastProg=pv;prog.style.transform="scaleY("+pv.toFixed(4)+")"}
 var hs=y>8;if(hs!==lastHdr){lastHdr=hs;hdr.classList.toggle("scrolled",hs)}
 if(reduced)return;
 var desktop=iw>860;
 /* hero: image settles from a slow zoom; the three headline lines fade out one by one
    as you scroll down, and return as you scroll back up (scrubbed, transform/opacity only) */
 if(heroBg&&homeActive&&sy<vh*1.25){
  var p=clamp01(sy/(vh*0.85));
  if(Math.abs(p-lastP)>0.0005){lastP=p;
   if(desktop){
    /* poster hero stays fixed: no zoom or drift, so the baked-in
       name, title and full face are never cropped or shifted */
    heroBg.style.transform="";
    /* no opacity fade on heroInner: it dimmed the Request/View Services
       buttons on desktop (lagging smoothed scroll) vs the phone */
    if(heroInner){heroInner.style.transform="translate3d(0,"+(Math.round(p*128)/2)+"px,0)";heroInner.style.opacity=""}
    heroWords.forEach(function(w,i){
     var wp=clamp01((p-i*0.13)/0.5);
     w.style.opacity=(1-wp).toFixed(2);
     w.style.transform="translate3d(0,"+(Math.round(-wp*88)/2)+"px,0)";
    });
   }else{
    /* phone poster hero stays fixed for the same reason */
    heroBg.style.transform="";
    if(heroInner){heroInner.style.transform="translate3d(0,"+Math.round(p*32)+"px,0)";heroInner.style.opacity=""}
    if(!wordsReset){wordsReset=true;heroWords.forEach(function(w){w.style.opacity="";w.style.transform=""})}
   }
  }
 }
 /* inner-image parallax: only photos crossing the viewport, capped travel, rounded writes */
 var amp=desktop?10:3,scale=desktop?"1.09":"1.07";
 for(var i=0;i<scrubItems.length;i++){
  var it=scrubItems[i];
  if(it.top+it.height<sy-40||it.top>sy+vh+40)continue;
  var ratio=Math.max(-1,Math.min(1,(it.top+it.height/2-sy-vh/2)/vh));
  var ty=desktop?Math.round(ratio*amp*2)/2:Math.round(ratio*amp);
  if(ty===it.last)continue;it.last=ty;
  it.img.style.transform="translate3d(0,"+ty+"px,0) scale("+scale+")";
 }
 /* full-bleed band: copy rises + background drifts (no clip-path scrub repainting the section) */
 if(fx.band&&fx.band.top+fx.band.height>sy&&fx.band.top<sy+vh){
  var bp=clamp01((vh-(fx.band.top-sy))/(vh*0.88)),inv=1-bp;
  if(desktop){
   if(bandWrap){bandWrap.style.transform="translate3d(0,"+(Math.round(inv*104)/2)+"px,0)";bandWrap.style.opacity=(0.3+bp*0.7).toFixed(2)}
   if(bandBg){var off=(fx.band.top+fx.band.height/2-sy-vh/2)*-0.09;
    bandBg.style.transform="translate3d(0,"+(Math.round(off*2)/2)+"px,0) scale("+(1.16-bp*0.08).toFixed(3)+")"}
  }else{
   if(bandWrap){bandWrap.style.transform="translate3d(0,"+Math.round(inv*28)+"px,0)";bandWrap.style.opacity=(0.45+bp*0.55).toFixed(2)}
   if(bandBg){var off2=Math.round((fx.band.top+fx.band.height/2-sy-vh/2)*-0.04);
    bandBg.style.transform="translate3d(0,"+off2+"px,0) scale(1.08)"}
  }
 }
}
function fxLoop(ts){
 var dt=lastFxT?Math.min(ts-lastFxT,50):16;lastFxT=ts;
 var target=window.scrollY,diff=target-smoothY;
 if(reduced||isPhone()){
  smoothY=target;onScrollFx(true);fxRaf=0;lastFxT=0;return;
 }
 smoothY+=diff*(1-Math.exp(-dt/58));
 if(Math.abs(target-smoothY)<0.06){smoothY=target;onScrollFx(true);fxRaf=0;lastFxT=0;return}
 onScrollFx(true);
 fxRaf=requestAnimationFrame(fxLoop);
}
document.addEventListener("visibilitychange",function(){
 if(document.hidden){if(fxRaf){cancelAnimationFrame(fxRaf);fxRaf=0}cancelGlide()}
});
function kickFx(){if(!fxRaf){lastFxT=0;fxRaf=requestAnimationFrame(fxLoop)}}
window.addEventListener("scroll",kickFx,{passive:true});
var fxResizeT=null;
window.addEventListener("resize",function(){clearTimeout(fxResizeT);
 fxResizeT=setTimeout(function(){collectScrub();onScrollFx()},160)},{passive:true});
window.addEventListener("load",function(){collectScrub();onScrollFx()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){collectScrub();onScrollFx()});
onScrollFx();

/* smooth section travel: one eased glide, duration grows with distance,
   header offset built in, any wheel/touch/key input hands control back instantly */
var glideRaf=0;
function cancelGlide(){if(glideRaf){cancelAnimationFrame(glideRaf);glideRaf=0}}
function glideTo(targetY,pace){
 cancelGlide();
 var maxY=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
 targetY=Math.max(0,Math.min(targetY,maxY));
 var startY=window.scrollY,dist=targetY-startY;
 if(reduced||Math.abs(dist)<4){window.scrollTo(0,targetY);return}
 /* pace<1 shortens only this glide (box centring runs a bit
    faster); omitted = the usual timing, easing curve identical */
 var dur=(isPhone()?Math.max(700,Math.min(700+Math.abs(dist)*0.3,1200)):Math.max(820,Math.min(820+Math.abs(dist)*0.34,1550)))*(pace||1),t0=null;
 function step(ts){
  if(!t0)t0=ts;
  var t=Math.min((ts-t0)/dur,1);
  var e=t<0.5?16*t*t*t*t*t:1-Math.pow(-2*t+2,5)/2;
  window.scrollTo(0,startY+dist*e);
  if(t<1)glideRaf=requestAnimationFrame(step);else glideRaf=0;
 }
 glideRaf=requestAnimationFrame(step);
}
["wheel","touchstart","touchmove"].forEach(function(ev){
 window.addEventListener(ev,cancelGlide,{passive:true});
});
window.addEventListener("keydown",function(e){
 if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].indexOf(e.key)>-1)cancelGlide();
});
/* back-to-top: small glass button opposite WhatsApp, appears after
   scrolling down, hides again at the top, glides up on the same
   eased travel as section links. Class toggles only when the
   threshold is crossed, so scrolling does no extra work. */
var toTop=document.getElementById("toTop");
if(toTop){
 var toTopShown=false;
 function syncToTop(){
  /* phone: appear sooner (280px); laptop threshold unchanged (600px).
     Read both scroll roots: some phone webviews report one, not the other. */
  var y=Math.max(window.scrollY||0,document.documentElement.scrollTop||0);
  var show=y>(window.innerWidth<=860?280:600);
  if(show===toTopShown)return;
  toTopShown=show;
  toTop.classList.toggle("show",show);
  toTop.setAttribute("aria-hidden",show?"false":"true");
  toTop.tabIndex=show?0:-1;
  if(!show&&document.activeElement===toTop)toTop.blur();
 }
 toTop.hidden=false;
 syncToTop();
 window.addEventListener("scroll",syncToTop,{passive:true});
 window.addEventListener("resize",syncToTop,{passive:true});
 toTop.addEventListener("click",function(){
  glideTo(0);
  var m=document.getElementById("main");
  if(m)try{m.focus({preventScroll:true})}catch(e){}
 });
}
/* centre-into-frame (ROOTS): hovering an individual box glides
   that box to the centre of the frame for reading \u2014 What We Do
   service boxes, On Site panels, Our Services boxes and review
   boxes only. Sections, headings, hero, clients, FAQ, footer and
   everything else never move on hover. The pointer must dwell in
   the box briefly (passing over it does nothing), the box must be
   meaningfully off-centre, and hovering the box's own link/button
   (View Service, Read full review) never moves the target you are
   about to click. Wheel/keys/click cancel, a cooldown after each
   glide stops boxes sliding under the pointer from chaining
   another, and a box already centred is left alone until the
   pointer leaves it. Motion is glideTo itself \u2014 the same smooth
   ease-in-out curve, run a bit faster (pace 0.72, shorter dwell)
   for centring only; every other glide keeps its timing. Phone tap and
   keyboard focus frame the same boxes only. Reduced motion:
   left alone entirely. */
if(!reduced)(function(){
 var BOX="#homeServices .card,#allServices .card,#otherServices .card,#gallery>button,#homeReviews .rev,#homeReviews .rev-panel,#allReviews .rev,#clientGrid figure,.group-strip>div,.topic-group,section.expertly-sec .ccard";
 var DWELL=380,COOLDOWN=900,USER_HOLD=1000,OFF=56;
 var hoverEl=null,centeredEl=null,dwellT=0,dwellEl=null;
 var lastPX=-1,lastPY=-1,retryT=0,scrollCheckT=0;
 var userScrollAt=0,cooldownUntil=0,pointerDown=false;
 function blocked(){
  if(document.documentElement.classList.contains("am-intro"))return true;
  /* just navigated: page must settle at its top first */
  if(window.__amRouteHoldUntil&&performance.now()<window.__amRouteHoldUntil)return true;
  var lb=document.getElementById("certLightbox");
  if(lb&&!lb.hidden)return true;
  var nav=document.getElementById("mainNav");
  return !!(nav&&nav.classList.contains("open"));
 }
 function topPad(){var hdr=document.getElementById("siteHeader");return hdr?hdr.offsetHeight:0}
 /* scroll position that centres the box in the frame below the
    sticky header; a box taller than that frame is framed by its
    top instead, and only while its top is still below the header
    line (once you are reading inside it, hover never pulls back) */
 function centreTarget(el){
  var r=el.getBoundingClientRect(),vh=window.innerHeight,pad=topPad(),target;
  if(r.height>vh-pad-24){
   if(r.top-pad<=OFF)return null;
   target=window.scrollY+r.top-pad-12;
  }else{
   target=window.scrollY+r.top+r.height/2-(pad+vh)/2;
  }
  var maxY=Math.max(0,document.documentElement.scrollHeight-vh);
  return Math.max(0,Math.min(target,maxY));
 }
 function frame(el){
  if(!el||!el.isConnected||blocked())return false;
  var target=centreTarget(el);
  if(target!==null&&Math.abs(target-window.scrollY)>=6)glideTo(target,0.72);
  return true;
 }
 function cancelDwell(){clearTimeout(dwellT);dwellT=0;dwellEl=null}
 /* hover-only eligibility, judged again at fire time so layout
    shifts during the dwell (a review expanding) are measured as
    they will be read, and cannot smuggle a yank through */
 function hoverTarget(el){
  if(!el||!el.isConnected||el===centeredEl||blocked())return null;
  var r=el.getBoundingClientRect(),vh=window.innerHeight;
  if(r.height<80)return null;
  var seen=Math.min(r.bottom,vh)-Math.max(r.top,0);
  if(seen<40)return null;
  var target=centreTarget(el);
  if(target===null||Math.abs(target-window.scrollY)<=OFF)return null;
  return target;
 }
 function fire(el){
  dwellT=0;dwellEl=null;
  if(pointerDown||hoverEl!==el)return;
  if(performance.now()-userScrollAt<USER_HOLD){
   dwellEl=el;dwellT=setTimeout(function(){fire(el)},USER_HOLD-(performance.now()-userScrollAt)+40);return;
  }
  if(glideRaf){ /* a glide is running: re-check shortly, same dwell */
   dwellEl=el;dwellT=setTimeout(function(){fire(el)},200);return;
  }
  var target=hoverTarget(el);
  if(target===null)return;
  centeredEl=el;
  cooldownUntil=performance.now()+COOLDOWN;
  glideTo(target,0.72);
 }
 function boxOf(t){
  if(!t||!t.closest)return null;
  var box=t.closest(BOX);
  if(!box)return null;
  /* the box's own link/button is hovered to use, not to frame:
     never slide it away from the pointer. The On Site panel is
     itself the button, so it still frames. */
  var ctl=t.closest("a,button,input,select,textarea,label,summary");
  if(ctl&&ctl!==box)return null;
  return box;
 }
 function noteHover(e){
  var el=boxOf(e.target);
  if(el!==hoverEl){
   hoverEl=el;
   if(centeredEl&&centeredEl!==el)centeredEl=null;
   cancelDwell();
  }
  if(!el||pointerDown||dwellEl===el||el===centeredEl)return;
  /* boxes sliding under a stationary pointer during a glide are
     not a hover: never schedule from them, or glides would chain.
     A real pointer move after the glide still schedules normally. */
  if(glideRaf)return;
  /* guards that expire on their own (route settle, cooldown,
     recent wheel scroll) retry once instead of dropping the
     hover entirely: a stationary pointer fires no new move */
  var wait=Math.max(cooldownUntil-performance.now(),
   userScrollAt+USER_HOLD-performance.now(),
   (window.__amRouteHoldUntil||0)-performance.now());
  if(wait>0){
   clearTimeout(retryT);
   retryT=setTimeout(function(){
    if(hoverEl===el&&lastPX>=0)noteHover({target:document.elementFromPoint(lastPX,lastPY)});
   },wait+60);
   return;
  }
  if(hoverTarget(el)===null)return;
  dwellEl=el;
  dwellT=setTimeout(function(){fire(el)},DWELL);
 }
 if(window.matchMedia("(any-hover:hover) and (any-pointer:fine)").matches){
  document.addEventListener("pointerover",function(e){
   if(e.pointerType&&e.pointerType!=="mouse"&&e.pointerType!=="pen")return;
   lastPX=e.clientX;lastPY=e.clientY;noteHover(e);
  },{passive:true});
  document.addEventListener("pointermove",function(e){
   if(e.pointerType&&e.pointerType!=="mouse"&&e.pointerType!=="pen")return;
   lastPX=e.clientX;lastPY=e.clientY;noteHover(e);
  },{passive:true});
  /* scrolling stops with the pointer resting on a box: re-check
     that box once the scroll settles, or hover-to-centre would
     never trigger until the mouse happened to move again */
  window.addEventListener("scroll",function(){
   if(lastPX<0||pointerDown||glideRaf)return;
   clearTimeout(scrollCheckT);
   scrollCheckT=setTimeout(function(){
    if(lastPX>=0&&!glideRaf)noteHover({target:document.elementFromPoint(lastPX,lastPY)});
   },260);
  },{passive:true});
  document.addEventListener("pointerout",function(e){
   if(!e.relatedTarget){hoverEl=null;centeredEl=null;cancelDwell()}
  },{passive:true});
  document.addEventListener("pointerdown",function(e){
   if(e.pointerType&&e.pointerType!=="mouse"&&e.pointerType!=="pen")return;
   pointerDown=true;cancelDwell();
  },{passive:true});
  document.addEventListener("pointerup",function(){pointerDown=false},{passive:true});
  document.addEventListener("pointercancel",function(){pointerDown=false},{passive:true});
  window.addEventListener("blur",function(){pointerDown=false;cancelDwell()});
 }
 ["wheel","touchstart"].forEach(function(ev){
  window.addEventListener(ev,function(){
   userScrollAt=performance.now();cancelDwell();
  },{passive:true});
 });
 window.addEventListener("keydown",function(e){
  if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].indexOf(e.key)>-1){
   userScrollAt=performance.now();cancelDwell();
  }
 },{passive:true});
 function pick(t){return t&&t.closest?t.closest(BOX):null}
 /* phone tap on the box body; taps on links, buttons and fields
    keep their own action untouched */
 document.addEventListener("click",function(e){
  if(window.innerWidth>860)return;
  if(e.target.closest("a,button,input,select,textarea,label,summary"))return;
  frame(pick(e.target));
 },{passive:true});
 /* focus: keyboard tabbing on laptop, tap-focus on phone (never a
    navigating link or a form field). Two frames' delay lets the
    browser's own focus scroll land first. */
 var keyboard=false;
 window.addEventListener("keydown",function(e){if(e.key==="Tab")keyboard=true},{passive:true});
 window.addEventListener("pointerdown",function(){keyboard=false},{passive:true});
 document.addEventListener("focusin",function(e){
  var t=e.target;
  if(t.closest&&t.closest("input,select,textarea,[contenteditable]"))return;
  if(!keyboard&&(window.innerWidth>860||t.closest("a[href]")))return;
  var el=pick(t);if(!el)return;
  requestAnimationFrame(function(){requestAnimationFrame(function(){frame(el)})});
 },{passive:true});
})();
/* nav/logo/footer link to the view already open: glide to top instead of a dead click or hard jump */
document.querySelectorAll('a[href^="#"]').forEach(function(a){
 a.addEventListener("click",function(e){
  if(a.hasAttribute("data-glide"))return;
  var href=a.getAttribute("href");
  if(href===(location.hash||"#home")){e.preventDefault();closeMenu(true);glideTo(0)}
 });
});
/* in-page section links (e.g. Safety strip -> On Site): glide within the
   homepage instead of touching the hash router, menu closes first */
document.querySelectorAll("[data-glide]").forEach(function(a){
 a.addEventListener("click",function(e){
  var target=document.getElementById(a.getAttribute("data-glide"));
  if(!target)return;
  e.preventDefault();closeMenu(true);
  var hdrH=document.getElementById("siteHeader").offsetHeight;
  glideTo(target.getBoundingClientRect().top+window.scrollY-hdrH+1);
 });
});
/* magnetic buttons removed (ROOTS): button text stays stable, no drift */
if(false){
 document.querySelectorAll(".btn").forEach(function(b){
  b.classList.add("magnetic");
  var r=null,raf=0,mx=0,my=0;
  b.addEventListener("mouseenter",function(){r=b.getBoundingClientRect()});
  b.addEventListener("mousemove",function(e){if(!r)return;mx=e.clientX;my=e.clientY;
   if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(!r)return;
    var dx=(mx-r.left-r.width/2)/r.width,dy=(my-r.top-r.height/2)/r.height;
    b.style.transform="translate3d("+(dx*7).toFixed(1)+"px,"+(dy*5-2).toFixed(1)+"px,0)"})});
  b.addEventListener("mouseleave",function(){r=null;b.style.transform=""});
  window.addEventListener("scroll",function(){if(r){r=null;b.style.transform=""}},{passive:true});
 });
}
/* footer motif when offscreen */
if("IntersectionObserver" in window){
 var foot=document.querySelector("footer");
 var ioPause=new IntersectionObserver(function(es){es.forEach(function(en){
  if(en.target===foot){foot.classList.toggle("motif-on",en.isIntersecting);if(en.isIntersecting)foot.classList.add("links-in")}
 })},{threshold:.05});
 if(foot)ioPause.observe(foot);
}
/* Project marquee (ROOTS): swipe/drag through the projects while
   the animation keeps moving — it never stops. One rAF loop owns
   the transform: the steady drift is added every frame, drag and
   trackpad offsets are added on top of it, and release inertia
   decays back into the same drift. A swipe is a gentle push:
   the release velocity is smoothed over the finger's last
   movement, then friction eases it down over a couple of
   seconds until only the drift remains — no abrupt stop, no
   jump. Offset wraps by exactly one set of cards (three sets
   are rendered), so the loop is seamless with no jump in either
   direction. touch-action:pan-y leaves vertical page scrolling
   to the browser; a vertical swipe cancels the drag instead of
   trapping the scroll. */
(function(){
 var wrap=document.getElementById("marqWrap"),track=document.getElementById("marquee");
 if(!wrap||!track)return;
 var SPEED=reduced?0:26; /* px/s, close to the old CSS loop pace */
 var FRICTION=1.35; /* gentle push: velocity time constant ~0.74s */
 var offset=0,vel=0,loop=0,dragging=false,pointerId=null;
 var lastX=0,lastT=0,lastFrame=performance.now();
 function measure(){
  var n=CLIENTS.length;
  if(track.children.length>n){
   var w=track.children[n].offsetLeft-track.children[0].offsetLeft;
   if(w>0)loop=w;
  }
 }
 var marqVisible=false,marqRunning=false;
 function frame(now){
  if(!marqVisible||document.hidden){marqRunning=false;return}
  var dt=Math.min(50,Math.max(0,now-lastFrame))/1000;
  lastFrame=now;
  if(!loop)measure();
  offset-=SPEED*dt;
  if(!dragging&&vel){
   offset+=vel*dt;
   vel*=Math.exp(-FRICTION*dt);
   if(Math.abs(vel)<1)vel=0;
  }
  if(loop>0){
   offset%=loop;
   if(offset>0)offset-=loop;
  }
  track.style.transform="translate3d("+offset.toFixed(2)+"px,0,0)";
  if(reduced&&!dragging&&!vel){marqRunning=false;return}
  requestAnimationFrame(frame);
 }
 /* performance: the drift loop runs only while the strip is on
    screen (it also stops on other views, where the section is
    display:none, and in a hidden tab). Behaviour on screen is
    unchanged: same speed, drag, inertia and seamless wrap. */
 function marqKick(){
  if(marqRunning||!marqVisible||document.hidden)return;
  marqRunning=true;lastFrame=performance.now();
  requestAnimationFrame(frame);
 }
 if("IntersectionObserver" in window){
  new IntersectionObserver(function(es){
   marqVisible=!!(es[0]&&es[0].isIntersecting);
   if(marqVisible)marqKick();
  },{rootMargin:"120px 0px"}).observe(wrap);
 }else{marqVisible=true;marqKick()}
 document.addEventListener("visibilitychange",function(){
  if(!document.hidden)marqKick()});
 window.addEventListener("resize",function(){loop=0;measure()},{passive:true});
 wrap.addEventListener("pointerdown",function(e){
  if(e.pointerType==="mouse"&&e.button!==0)return;
  dragging=true;pointerId=e.pointerId;marqKick();
  lastX=e.clientX;lastT=performance.now();vel=0;
  wrap.classList.add("dragging");
  try{wrap.setPointerCapture(e.pointerId)}catch(err){}
 });
 wrap.addEventListener("pointermove",function(e){
  if(!dragging||e.pointerId!==pointerId)return;
  var now=performance.now(),dx=e.clientX-lastX,dt=Math.max(1,now-lastT)/1000;
  offset+=dx;
  /* time-based smoothing, so the release velocity is the
     finger's recent pace at any event rate, not one jittery
     final sample */
  var alpha=1-Math.exp(-dt/0.07);
  vel+=((dx/dt)-vel)*alpha;
  lastX=e.clientX;lastT=now;
 });
 function endDrag(e,cancelled){
  if(!dragging||e.pointerId!==pointerId)return;
  dragging=false;pointerId=null;
  wrap.classList.remove("dragging");
  if(cancelled||reduced){vel=0;return}
  /* a finger that paused before lifting pushes softer, easing
     the velocity down with the pause instead of cutting it */
  var hold=performance.now()-lastT;
  if(hold>60)vel*=Math.exp(-(hold-60)/140);
  vel=Math.max(-1100,Math.min(1100,vel*0.92));
 }
 wrap.addEventListener("pointerup",function(e){endDrag(e,false)});
 wrap.addEventListener("pointercancel",function(e){endDrag(e,true)});
 /* trackpad horizontal swipe / shift-wheel moves the strip;
    plain vertical wheel is left alone so the page scrolls.
    Wheel movement feeds the same gentle velocity, so the strip
    glides on and settles instead of stopping with the wheel. */
 wrap.addEventListener("wheel",function(e){
  var dx=e.deltaX;
  if(e.shiftKey&&!dx)dx=e.deltaY;
  if(!dx||(!e.shiftKey&&Math.abs(dx)<=Math.abs(e.deltaY)))return;
  e.preventDefault();
  var unit=e.deltaMode===1?16:(e.deltaMode===2?wrap.clientWidth:1);
  offset-=dx*unit*0.55;
  vel=Math.max(-1100,Math.min(1100,vel-dx*unit*3.2));
 },{passive:false});
 wrap.addEventListener("dragstart",function(e){e.preventDefault()});
 /* keyboard: left/right arrows while the strip is focused push it
    with the same velocity-and-friction glide as a swipe (dir 1
    moves the strip right, -1 left); reduced motion steps instead */
 window.__amMarqPush=function(dir){
  if(reduced){offset+=dir*320;marqKick();return}
  vel=Math.max(-1100,Math.min(1100,vel+dir*520));};
})();
var menuOpenY=0,menuCloseTimer=null;
function closeMenu(smooth){
 var nav=document.getElementById("mainNav"),b=document.getElementById("burger");
 if(!nav.classList.contains("open"))return;
 b.setAttribute("aria-expanded","false");b.setAttribute("aria-label",t("Open menu"));
 if(smooth&&!reduced&&window.innerWidth<=860){
  nav.classList.remove("open");nav.classList.add("closing");
  clearTimeout(menuCloseTimer);
  menuCloseTimer=setTimeout(function(){nav.classList.remove("closing")},300);
 }else{nav.classList.remove("open","closing")}
}
document.getElementById("burger").addEventListener("click",function(){
 var nav=document.getElementById("mainNav");
 if(nav.classList.contains("open")){closeMenu(true);return}
 /* origin-aware: grow the panel out of this button's centre (works in
    Arabic too, where the button sits on the other side) */
 try{var bR=this.getBoundingClientRect(),nR=nav.parentElement.getBoundingClientRect();
  nav.style.setProperty("--menu-ox",Math.round(bR.left+bR.width/2-nR.left)+"px");
  nav.style.setProperty("--menu-oy",Math.round(bR.top+bR.height/2-(nR.bottom+11))+"px");
 }catch(e){}
 clearTimeout(menuCloseTimer);nav.classList.remove("closing");
 nav.classList.add("open");menuOpenY=window.scrollY;
 this.setAttribute("aria-expanded","true");this.setAttribute("aria-label",t("Close menu"))});
/* scrolling with the menu open closes it (small threshold so a tap-jitter does not) */
var navEl=document.getElementById("mainNav");
window.addEventListener("scroll",function(){
 if(navEl.classList.contains("open")&&Math.abs(window.scrollY-menuOpenY)>24)closeMenu(true);
},{passive:true});
window.addEventListener("wheel",function(e){
 if(navEl.classList.contains("open")&&Math.abs(e.deltaY)>8)closeMenu(true);
},{passive:true});
var menuTouchY=null;
window.addEventListener("touchstart",function(e){menuTouchY=e.touches[0].clientY},{passive:true});
window.addEventListener("touchmove",function(e){
 if(navEl.classList.contains("open")&&menuTouchY!==null&&Math.abs(e.touches[0].clientY-menuTouchY)>24)closeMenu(true);
},{passive:true});
window.addEventListener("resize",function(){if(window.innerWidth>860)closeMenu(false)});
/* Keyboard interaction (ROOTS): the laptop keyboard drives the site
   the same way touch and mouse do. Backspace goes to the previous
   page/view (Shift+Backspace forward), through the same browser
   history the hash router already writes, so Backspace, Alt+arrows
   and the browser back/forward buttons all agree for routes and
   articles. It never fires while typing in a field. Escape closes
   the topmost open layer (topics menu, main menu, an open FAQ);
   the certificate lightbox keeps its own Escape. Arrow keys move
   through the main menu, the Topics menu, card grids, the gallery,
   the section dots and the project strip; Home/End travel to the
   top/bottom of the page (first/last item inside menus). Enter and
   Space activate buttons, summaries and card-style links natively
   or by the card rule below. Plain scrolling keys are never
   hijacked outside a focused menu, card or strip. */
(function(){
 function editable(t){
  return !!(t&&(t.isContentEditable||
   (t.closest&&t.closest("input,textarea,select,[contenteditable]"))));}
 function focusables(root,sel){
  if(!root)return[];
  return Array.prototype.slice.call(root.querySelectorAll(sel))
   .filter(function(el){return !el.disabled&&el.getClientRects().length});}
 function move(list,cur,dir){
  var i=list.indexOf(cur);if(i<0||list.length<2)return false;
  list[(i+dir+list.length)%list.length].focus();return true;}
 var CARD_GROUPS=[
  [".svc-grid","a.more"],
  [".ins-grid","a.ins-card"],
  [".rev-grid",".cert-view-btn"],
  [".path-grid","a.path"],
  [".faq-grid","summary"],
  ["#gallery","button"],
  [".logo-grid","figure[tabindex]"],
  ["#fpDots","button"]];
 /* on window, registered after the glide-cancel key handler, so a
    Home/End glide started here is not cancelled by that handler
    later in the same keypress */
 window.addEventListener("keydown",function(e){
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey)return;
  var t=e.target,key=e.key;
  var lb=document.getElementById("certLightbox");
  var certOpen=!!(lb&&!lb.hidden);
  if(key==="Backspace"){
   if(editable(t))return; /* typing: Backspace deletes, as always */
   e.preventDefault();
   if(certOpen){
    var cb=document.getElementById("certLbClose");
    if(cb)cb.click(); /* one layer back: close the certificate */
    return;}
   if(e.shiftKey)history.forward();else history.back();
   return;}
  if(editable(t))return;
  if(key==="Escape"){
   if(certOpen)return; /* the lightbox handler closes it */
   var topics=document.getElementById("insTopics");
   if(topics&&topics.classList.contains("is-open")){
    topics.classList.remove("is-open");
    var tb=document.getElementById("insTopicsBtn");
    if(tb){tb.setAttribute("aria-expanded","false");tb.focus();}
    e.preventDefault();return;}
   var nav=document.getElementById("mainNav");
   if(nav&&nav.classList.contains("open")){
    closeMenu(true);
    document.getElementById("burger").focus();
    e.preventDefault();return;}
   var det=t.closest?t.closest("details[open]"):null;
   if(det&&!det.classList.contains("foot-acc")){
    det.open=false;
    var s=det.querySelector("summary");if(s)s.focus();
    e.preventDefault();}
   return;}
  /* Space activates card-style links like buttons; plain text links
     keep the native Space-to-scroll behaviour */
  if(key===" "&&t.closest&&t.closest("a.ins-card,a.path,.card a.more")){
   e.preventDefault();t.closest("a").click();return;}
  var isArrow=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].indexOf(key)>-1;
  if(!isArrow&&key!=="Home"&&key!=="End")return;
  var dir=(key==="ArrowRight"||key==="ArrowDown")?1:-1;
  /* main menu: arrows walk the links, Home/End jump to the ends */
  if(t.closest&&t.closest("#mainNav")){
   var links=focusables(document.getElementById("mainNav"),"a[href]");
   if(!links.length)return;
   e.preventDefault();
   if(key==="Home")links[0].focus();
   else if(key==="End")links[links.length-1].focus();
   else move(links,t.closest("a"),dir);
   return;}
  /* burger: ArrowDown/Up opens the menu onto its first/last link */
  if(t.id==="burger"&&(key==="ArrowDown"||key==="ArrowUp")){
   var nav2=document.getElementById("mainNav");
   if(nav2&&!nav2.classList.contains("open"))t.click();
   var ls=focusables(nav2,"a[href]");
   if(ls.length){e.preventDefault();
    ls[key==="ArrowDown"?0:ls.length-1].focus();}
   return;}
  /* Topics button: ArrowDown/Up opens onto the chosen topic */
  if(t.id==="insTopicsBtn"&&(key==="ArrowDown"||key==="ArrowUp")){
   var wrap=document.getElementById("insTopics");
   if(wrap&&!wrap.classList.contains("is-open"))t.click();
   var items=focusables(document.getElementById("insTopicsList"),".ins-topic");
   var cur=items.filter(function(x){
    return x.classList.contains("is-on");})[0]||items[0];
   if(cur){e.preventDefault();cur.focus();}
   return;}
  if(t.closest&&t.closest("#insTopicsList")){
   var items2=focusables(document.getElementById("insTopicsList"),".ins-topic");
   if(!items2.length)return;
   e.preventDefault();
   if(key==="Home")items2[0].focus();
   else if(key==="End")items2[items2.length-1].focus();
   else move(items2,t.closest(".ins-topic"),dir);
   return;}
  /* About tabs already own their arrows and Home/End */
  if(t.closest&&t.closest("[role='tablist']"))return;
  /* project strip: left/right arrows push it, same glide as a swipe */
  if(t.id==="marqWrap"&&(key==="ArrowLeft"||key==="ArrowRight")){
   e.preventDefault();
   if(window.__amMarqPush)
    window.__amMarqPush(key==="ArrowRight"?-1:1);
   return;}
  /* card grids: arrows move focus card to card */
  if(isArrow&&t.closest){
   for(var g=0;g<CARD_GROUPS.length;g++){
    var box=t.closest(CARD_GROUPS[g][0]);
    if(!box)continue;
    var cards=focusables(box,CARD_GROUPS[g][1]);
    var curEl=t.closest(CARD_GROUPS[g][1]);
    if(curEl&&move(cards,curEl,dir)){e.preventDefault();return;}
   }
   return; /* elsewhere arrows scroll the page, untouched */}
  /* Home/End: top and bottom of the page, on the house glide */
  if(key==="Home"||key==="End"){
   if(certOpen)return;
   e.preventDefault();
   glideTo(key==="Home"?0:document.documentElement.scrollHeight);}
 });
})();
var tabBtns=Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));
/* About / Mission / Vision tabs, smoothed: one orange pill glides behind
   the selected tab on transform alone (equal-width tabs, so no width
   animation), the panel crossfades while the stage height glides to the
   new text, and the incoming text slides in from the side the pill
   travelled from. Direction comes from real pixel positions, so Arabic
   RTL is correct. Rapid taps cancel cleanly; reduced motion is instant. */
var tabsEl=document.querySelector(".about-copy .tabs"),
 tabPill=tabsEl?tabsEl.querySelector(".tab-pill"):null,pillX=null,
 tabStage=document.querySelector(".about-copy .tab-stage"),
 tabTimer=null,tabCurrent=tabBtns.filter(function(b){
  return b.getAttribute("aria-selected")==="true"})[0]||tabBtns[0];
function moveTabPill(animate){
 if(!tabPill||!tabsEl)return;
 var sel=tabsEl.querySelector('[aria-selected="true"]');
 if(!sel||!sel.offsetWidth)return;
 var x=sel.offsetLeft,w=sel.offsetWidth;
 if(pillX===null||!animate||reduced){
  tabPill.style.transition="none";
  tabPill.style.width=w+"px";
  tabPill.style.transform="translate3d("+x+"px,0,0)";
  void tabPill.offsetWidth;tabPill.style.transition="";
 }else{
  tabPill.style.width=w+"px";
  tabPill.style.transform="translate3d("+x+"px,0,0)";
 }
 pillX=x;tabsEl.classList.add("pill-live");
}
window.__amTabPill=function(on){
 if(on)requestAnimationFrame(function(){moveTabPill(pillX!==null)});};
window.addEventListener("resize",function(){moveTabPill(false)},{passive:true});
if(document.fonts&&document.fonts.ready)
 document.fonts.ready.then(function(){moveTabPill(false)});
function tabPanel(btn){return document.getElementById(btn.getAttribute("data-tab"))}
function settleTabs(){
 clearTimeout(tabTimer);tabTimer=null;
 tabBtns.forEach(function(b){var p=tabPanel(b),on=b===tabCurrent;
  p.hidden=!on;p.removeAttribute("aria-hidden");
  p.classList.remove("tab-leave","tab-out","tab-enter","tab-in",
   "tab-from-r","tab-from-l")});
 if(tabStage)tabStage.style.height="";
}
function selectTab(btn,focus){
 if(btn===tabCurrent){if(focus)btn.focus();return}
 var prev=tabCurrent;tabCurrent=btn;
 var fromX=prev?prev.offsetLeft:btn.offsetLeft;
 tabBtns.forEach(function(x){var on=x===btn;
  x.setAttribute("aria-selected",on);x.tabIndex=on?0:-1});
 moveTabPill(true);
 if(focus)btn.focus();
 var oldP=prev?tabPanel(prev):null,newP=tabPanel(btn);
 if(reduced||!tabStage||!oldP||!newP){settleTabs();return}
 /* cancel any glide still running, then crossfade + height glide */
 clearTimeout(tabTimer);
 tabBtns.forEach(function(b){var p=tabPanel(b);
  if(p!==oldP&&p!==newP)p.hidden=true;
  p.classList.remove("tab-leave","tab-out","tab-enter","tab-in",
   "tab-from-r","tab-from-l")});
 var startH=tabStage.offsetHeight;
 oldP.hidden=false;oldP.setAttribute("aria-hidden","true");
 oldP.classList.add("tab-leave");
 newP.hidden=false;newP.removeAttribute("aria-hidden");
 newP.classList.add("tab-enter",
  btn.offsetLeft>=fromX?"tab-from-r":"tab-from-l");
 tabStage.style.height=startH+"px";
 void tabStage.offsetHeight;
 tabStage.style.height=newP.offsetHeight+"px";
 requestAnimationFrame(function(){
  oldP.classList.add("tab-out");newP.classList.add("tab-in")});
 tabTimer=setTimeout(settleTabs,560);
}
tabBtns.forEach(function(btn,i){
 btn.addEventListener("click",function(){selectTab(btn,false)});
 btn.addEventListener("keydown",function(e){
  var rtl=document.documentElement.dir==="rtl",n=null;
  if(e.key==="ArrowRight")n=tabBtns[(i+(rtl?-1:1)+tabBtns.length)%tabBtns.length];
  else if(e.key==="ArrowLeft")n=tabBtns[(i+(rtl?1:-1)+tabBtns.length)%tabBtns.length];
  else if(e.key==="Home")n=tabBtns[0];
  else if(e.key==="End")n=tabBtns[tabBtns.length-1];
  if(n){e.preventDefault();selectTab(n,true)}
 });
});
/* On Site gallery: hover zooms into the detail on laptop, no click needed.
   Real mouse/pen movement drives it (touchscreen laptops included, like the
   custom cursor); moving across switches panels and leaving the gallery
   restores the opening panel. On phones the details reveal by themselves
   as each card scrolls through the middle of the screen — no tap needed —
   with the previous card collapsing in the same glide, so one card is
   open at a time and the gallery height never jumps. Scrolling well away
   resets to the opening card off-screen. Keyboard focus still expands,
   and a tap is respected until the visitor scrolls on. */
(function(){
 var gallery=document.getElementById("gallery");
 if(!gallery)return;
 var panels=Array.prototype.slice.call(gallery.querySelectorAll("button"));
 var home=panels[0],hoverPanel=null,focusPanel=null,leaveT=null;
 var mqPhone=window.matchMedia("(max-width:860px)");
 var tapPanel=null,tapY=0,near=false,ticking=false;
 var current=home,centers=null,lastScrollY=-1,measuredAt=0;
 function setActive(panel){
  if(panel===current)return;
  if(current)current.setAttribute("aria-expanded","false");
  panel.setAttribute("aria-expanded","true");
  current=panel;
 }
 function activePanel(){return current}
 /* phone card heights are fixed, so each card's centre in document
    coordinates is stable: measure once when the gallery nears the
    screen (and on resize), never inside the scroll handler — the
    per-frame getBoundingClientRect reads against animating heights
    were half the chop */
 function measure(){
  measuredAt=Date.now();
  centers=panels.map(function(btn){
   var r=btn.getBoundingClientRect();
   return r.top+window.scrollY+r.height/2;
  });
 }
 function finePointer(e){
  return window.innerWidth>860&&(!e.pointerType||e.pointerType==="mouse"||e.pointerType==="pen");
 }
 /* phone scroll reveal: open the card nearest the middle of the
    viewport (just below centre, clear of the fixed header), from the
    cached centres and the scroll position only — no layout reads.
    A 48px dead zone around each midpoint stops the open card
    flip-flopping (and restarting its glide) on a slow scroll. */
 function updateFromScroll(force){
  ticking=false;
  if(!mqPhone.matches||!near||focusPanel)return;
  var y=window.scrollY;
  if(y===lastScrollY&&centers)return;
  lastScrollY=y;
  if(tapPanel){
   if(Math.abs(y-tapY)<=160)return;
   tapPanel=null;
  }
  /* deferred sections above can still shift the gallery after the
     first measure; refresh the cache at most once every 1.5s, never
     per frame */
  if(!centers||Date.now()-measuredAt>1500)measure();
  var vh=window.innerHeight||document.documentElement.clientHeight;
  var anchor=y+Math.min(vh*0.58,vh*0.5+48);
  var best=null,bestDist=Infinity,curDist=Infinity;
  for(var i=0;i<panels.length;i++){
   var d=Math.abs(centers[i]-anchor);
   if(panels[i]===current)curDist=d;
   if(d<bestDist){bestDist=d;best=panels[i]}
  }
  if(best&&best!==current&&(force||bestDist<curDist-48||curDist>vh))setActive(best);
 }
 function schedule(){
  if(ticking)return;
  ticking=true;requestAnimationFrame(updateFromScroll);
 }
 panels.forEach(function(btn){
  btn.addEventListener("pointerenter",function(e){
   if(!finePointer(e))return;
   clearTimeout(leaveT);
   if(hoverPanel===btn)return;
   hoverPanel=btn;setActive(btn);
  });
  btn.addEventListener("focus",function(){
   /* a tap also focuses on phones; only keyboard focus should hold
      the card open against the scroll reveal */
   if(mqPhone.matches){
    var kb=true;
    try{kb=btn.matches(":focus-visible")}catch(err){}
    if(!kb)return;
   }
   focusPanel=btn;setActive(btn);
  });
  btn.addEventListener("click",function(){
   setActive(btn);
   if(mqPhone.matches){tapPanel=btn;tapY=window.scrollY}
  });
 });
 /* scrolling the section under a still mouse, then moving, still zooms */
 gallery.addEventListener("pointermove",function(e){
  if(!finePointer(e))return;
  var btn=e.target.closest?e.target.closest("#gallery button"):null;
  if(btn&&btn!==hoverPanel){hoverPanel=btn;setActive(btn)}
 },{passive:true});
 gallery.addEventListener("pointerleave",function(e){
  if(!finePointer(e))return;
  leaveT=setTimeout(function(){hoverPanel=null;setActive(focusPanel||home)},160);
 });
 gallery.addEventListener("focusout",function(e){
  if(gallery.contains(e.relatedTarget))return;
  focusPanel=null;
  if(mqPhone.matches){lastScrollY=-1;schedule()}
  else setActive(hoverPanel||home);
 });
 /* only track scrolling while the gallery is within reach of view;
    entering that zone measures the card centres once, promotes the
    reveal layers and pre-decodes the photos so the first switch is
    already smooth; leaving it drops the layers and resets to the
    opening card, unseen */
 if("IntersectionObserver" in window){
  var ioNear=new IntersectionObserver(function(es){es.forEach(function(en){
   near=en.isIntersecting;
   if(near){
    if(mqPhone.matches){
     gallery.classList.add("acc-live");
     measure();lastScrollY=-1;
     panels.forEach(function(btn){
      var im=btn.querySelector("img");
      if(im){im.loading="eager";if(im.decode)im.decode().catch(function(){})}
     });
    }
    schedule();
   }else{
    gallery.classList.remove("acc-live");
    if(mqPhone.matches){tapPanel=null;setActive(home)}
   }
  })},{rootMargin:"75% 0px 75% 0px",threshold:0});
  ioNear.observe(gallery);
 }else near=true;
 window.addEventListener("scroll",function(){
  if(mqPhone.matches&&near)schedule();
 },{passive:true});
 window.addEventListener("resize",function(){
  centers=null;
  if(mqPhone.matches)schedule();
 },{passive:true});
 function onMqChange(){
  centers=null;lastScrollY=-1;
  if(mqPhone.matches){if(near)gallery.classList.add("acc-live");schedule()}
  else{gallery.classList.remove("acc-live");tapPanel=null;setActive(focusPanel||hoverPanel||home)}
 }
 if(mqPhone.addEventListener)mqPhone.addEventListener("change",onMqChange);
 else if(mqPhone.addListener)mqPhone.addListener(onMqChange);
 /* refresh restored mid-section: open the right card settled, no glide */
 if(mqPhone.matches){
  gallery.classList.add("acc-settle");
  var r0=gallery.getBoundingClientRect(),vh0=window.innerHeight||0;
  near=r0.bottom>-vh0*0.75&&r0.top<vh0*1.75;
  if(near)gallery.classList.add("acc-live");
  measure();
  updateFromScroll(true);
  requestAnimationFrame(function(){requestAnimationFrame(function(){
   gallery.classList.remove("acc-settle");
  })});
 }
})();
/* no visible pause control (ROOTS): the logo marquee pauses silently
   on hover/focus-within in CSS, stops under reduced motion, and the
   offscreen observer above pauses it when it leaves the viewport */
/* reveal (content visible by default; animation only enhances) */
var revealIO=null,revealFallbackT=null;
function initReveal(){
 if(reduced||!("IntersectionObserver" in window))return;
 if(!revealIO){
  revealIO=new IntersectionObserver(function(es){window.__ioFired=true;es.forEach(function(en){
   if(en.isIntersecting){en.target.classList.add("in");revealIO.unobserve(en.target)}})},{threshold:0,rootMargin:"0px 0px 45% 0px"});
 }
 document.querySelectorAll(".view.active .reveal:not(.in):not(.pre)").forEach(function(el){
  /* refresh with restored scroll: what is already on screen stays settled,
     it does not fade from hidden as if it had just scrolled in */
  if(window.__amRestored&&el.getBoundingClientRect().top<window.innerHeight*0.92){
   el.classList.add("in");return}
  el.classList.add("pre");
  var sibs=el.parentElement?Array.prototype.indexOf.call(el.parentElement.children,el):0;
  el.style.setProperty("--d",(Math.min(sibs,5)*0.09)+"s");
  revealIO.observe(el)});
 clearTimeout(revealFallbackT);
 revealFallbackT=setTimeout(function(){document.querySelectorAll(".view.active .reveal.pre").forEach(function(el){
  var r=el.getBoundingClientRect();if(r.top<window.innerHeight)el.classList.add("in")})},2600);
}
/* heading line-mask reveals (split on existing line breaks only) */
(function(){
 var heads=document.querySelectorAll(".head h2,.paths h2,.band h2,.cta-band h2,.phero h1:not(#svcTitle):not(#insTitle)");
 heads.forEach(function(hd){
  hd.innerHTML=hd.innerHTML.split(/<br\s*\/?>/i).map(function(part){
   return '<span class="hline"><span>'+part+'</span></span>'}).join("");
 });
 if(reduced||!("IntersectionObserver" in window)){
  heads.forEach(function(hd){hd.classList.add("lines-in")});return;
 }
 var ioH=new IntersectionObserver(function(es){window.__ioFired=true;es.forEach(function(en){
  if(en.isIntersecting){en.target.classList.add("lines-in");ioH.unobserve(en.target)}})},
  {threshold:0,rootMargin:"0px 0px 45% 0px"});
 heads.forEach(function(hd){
  /* already on screen at load/refresh: settled, never half-masked */
  if(hd.getBoundingClientRect().top<window.innerHeight*0.98)hd.classList.add("lines-in","lines-settled");
  else ioH.observe(hd)});
 setTimeout(function(){if(!window.__ioFired){
  document.querySelectorAll(".reveal.pre").forEach(function(el){el.classList.add("in")});
  heads.forEach(function(hd){hd.classList.add("lines-in")});
 }},2500);
})();
/* full-page section dots: progress + jump, homepage only */
(function(){
 var dots=document.getElementById("fpDots");
 var pages=Array.prototype.slice.call(document.querySelectorAll("#view-home .fp-page"));
 if(!dots||!pages.length)return;
 pages.forEach(function(pg,i){
  var b=document.createElement("button");
  b.type="button";b.dataset.fp=pg.getAttribute("data-fp");
  b.setAttribute("aria-label",isAr()?"الانتقال إلى قسم "+t(b.dataset.fp):"Go to "+b.dataset.fp+" section");
  b.title=t(b.dataset.fp);b.innerHTML="<i></i>";
  b.addEventListener("click",function(){
   if(i===0){glideTo(0);return}
   var hdrH=document.getElementById("siteHeader").offsetHeight;
   glideTo(pg.getBoundingClientRect().top+window.scrollY-hdrH+1);
  });
  dots.appendChild(b);
 });
 var btns=Array.prototype.slice.call(dots.children);
 function setActive(i){btns.forEach(function(b,j){b.classList.toggle("on",j===i);if(j===i)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current")})}
 setActive(0);
 if("IntersectionObserver" in window){
  var ioFp=new IntersectionObserver(function(es){es.forEach(function(en){
   if(en.isIntersecting)setActive(pages.indexOf(en.target))})},
   {rootMargin:"-42% 0px -42% 0px",threshold:0});
  pages.forEach(function(pg){ioFp.observe(pg)});
  /* dots fade out over the footer so the pill never covers footer
     text or the services toggle (either language, phone or laptop) */
  var foot=document.querySelector("footer");
  if(foot){
   var ioFoot=new IntersectionObserver(function(es){es.forEach(function(en){
    dots.classList.toggle("fp-hide",en.isIntersecting)})},
    {rootMargin:"-55% 0px 0px 0px",threshold:0});
   ioFoot.observe(foot);
  }
 }
 window.__fpDots=dots;
})();

/* footer groups: expanded on desktop, collapsed on phones */
(function(){
 var mq=window.matchMedia("(max-width:860px)");
 function sync(){document.querySelectorAll(".foot-acc").forEach(function(d){d.open=!mq.matches})}
 sync();
 if(mq.addEventListener)mq.addEventListener("change",sync);
})();

/* eyebrow letter stagger (dark / full-bleed sections only) */
(function(){
 var brows=document.querySelectorAll(".paths .eyebrow,.band .eyebrow,.cta-band .eyebrow");
 brows.forEach(function(b){
  var txt=b.textContent;b.textContent="";
  b.setAttribute("aria-label",txt);
  var wrap=document.createElement("span");wrap.className="letters";wrap.setAttribute("aria-hidden","true");
  txt.split("").forEach(function(ch,i){
   var sp=document.createElement("span");sp.className="eltr";
   sp.textContent=ch===" "?"\u00A0":ch;sp.style.transitionDelay=(i*0.028)+"s";wrap.appendChild(sp)});
  b.appendChild(wrap)});
 if(reduced||!("IntersectionObserver" in window)){brows.forEach(function(b){b.classList.add("letters-in")});return}
 var ioB=new IntersectionObserver(function(es){es.forEach(function(en){
  if(en.isIntersecting){en.target.classList.add("letters-in");ioB.unobserve(en.target)}})},
  {threshold:.35,rootMargin:"0px 0px 8% 0px"});
 brows.forEach(function(b){ioB.observe(b)});
})();
/* Start a Project: letters glide in from the right when the section
   scrolls into view; resets only once fully off screen, so re-entering
   replays it and scrolling away never reverses it mid-view */
(function(){
 if(!ctaGiant||reduced||!("IntersectionObserver" in window))return;
 var band=ctaGiant.parentElement;
 ctaGiant.classList.add("cg-arm");
 var ioCta=new IntersectionObserver(function(es){es.forEach(function(en){
  if(en.isIntersecting){if(en.intersectionRatio>=0.32)ctaGiant.classList.add("cg-in")}
  else ctaGiant.classList.remove("cg-in");
 })},{threshold:[0,0.32]});
 ioCta.observe(band);
})();
route(false,true); /* first-load cleared on first navigation in route(), so viewIn never restarts on the initial view */
setTimeout(function(){document.querySelectorAll(".reveal.pre").forEach(function(el){el.classList.add("in")})},3200);
/* remember scroll per page for a stable refresh (session only) */
(function(){var saveT=0,lastSave=0;
 window.addEventListener("scroll",function(){
  var now=Date.now();
  if(saveT||now-lastSave<300)return;
  saveT=setTimeout(function(){saveT=0;lastSave=Date.now();
   rememberScroll();
   try{sessionStorage.setItem("am-scroll",JSON.stringify({h:location.hash||"#home",y:Math.round(window.scrollY)}))}catch(e){}},120);
 },{passive:true});
})();
document.getElementById("skipLink").addEventListener("click",function(e){
 e.preventDefault();document.getElementById("main").focus({preventScroll:true});
 window.scrollTo(0,0);});
/* a failed photo must never sit invisible on its skeleton */
document.addEventListener("error",function(e){
 if(e.target&&e.target.tagName==="IMG")e.target.classList.add("ld")},true);
/* ===== cursor tracker, restored (blue/brown) =====
   Small transparent ring + dot placed exactly at the pointer on
   each move: 1:1, no lag, no rAF easing, native pointer kept.
   Grows over interactive elements, hides over text fields and
   when leaving the window. Mouse/pen on wide viewports only;
   touch/phone keep the native behaviour. */
(function(){
 var cur=document.getElementById("amCursor");
 if(!cur)return;
 var fine=window.matchMedia("(any-hover:hover) and (any-pointer:fine)");
 var shown=false,state="",mx=-100,my=-100,scrollRaf=0,moveRaf=0,lastTarget=null,hdrH=0,hdrAt=0;
 function wide(){return window.innerWidth>=861||fine.matches}
 function setState(next){
  if(next===state)return;state=next;
  cur.classList.toggle("is-link",next==="link");
  cur.classList.toggle("is-text",next==="text");
  cur.classList.toggle("is-menu",next==="menu");
 }
 function stateFor(t){
  /* ROOTS: tracker disappears completely over the menu/header,
     returns smoothly in page content. Small exit hysteresis so
     the boundary never flickers. */
  if(!hdrH||performance.now()-hdrAt>600){var hdr=document.getElementById("siteHeader");
   hdrH=hdr?hdr.offsetHeight:0;hdrAt=performance.now()}
  var hh=hdrH;
  if(t&&t.closest&&t.closest("#siteHeader,#mainNav"))return "menu";
  if(hh&&my<=hh+(state==="menu"?8:0))return "menu";
  if(!t||!t.closest)return "";
  if(t.closest("input,textarea,select,[contenteditable]"))return "text";
  if(t.closest("a,button,summary,label,[role='button'],.rev,.cl,.card,.acc button,.logo-grid figure,.group-strip>div,.topic-group,.path"))return "link";
  return "";
 }
 function show(){if(shown)return;shown=true;document.documentElement.classList.add("cur-live")}
 function hide(){
  if(!shown)return;shown=false;state="";
  document.documentElement.classList.remove("cur-live");
  cur.classList.remove("is-link","is-text","is-menu","is-down");
 }
 function move(x,y,t){
  mx=x;my=y;lastTarget=t;
  if(moveRaf)return;
  moveRaf=requestAnimationFrame(function(){
   moveRaf=0;
   if(!wide()){hide();return}
   cur.style.transform="translate3d("+mx+"px,"+my+"px,0)";
   show();setState(stateFor(lastTarget));
  });
 }
 function onMove(e){
  if(e.pointerType==="touch"||document.documentElement.classList.contains("am-intro"))return;
  move(e.clientX,e.clientY,e.target);
 }
 if(window.PointerEvent){
  document.addEventListener("pointermove",onMove,{passive:true});
  document.addEventListener("pointerdown",function(e){
   if(e.pointerType==="touch"){hide();return}
   if(shown)cur.classList.add("is-down");
  },{passive:true});
  document.addEventListener("pointerup",function(){cur.classList.remove("is-down")},{passive:true});
  document.addEventListener("pointercancel",function(){cur.classList.remove("is-down")},{passive:true});
  document.addEventListener("pointerout",function(e){if(!e.relatedTarget)hide()},{passive:true});
 }else{
  document.addEventListener("mousemove",onMove,{passive:true});
  document.addEventListener("mousedown",function(){if(shown)cur.classList.add("is-down")},{passive:true});
  document.addEventListener("mouseup",function(){cur.classList.remove("is-down")},{passive:true});
 }
 document.documentElement.addEventListener("mouseleave",hide);
 window.addEventListener("blur",hide);
 window.addEventListener("resize",function(){hdrH=0;if(!wide())hide()},{passive:true});
 window.addEventListener("scroll",function(){
  if(!shown||scrollRaf)return;
  scrollRaf=requestAnimationFrame(function(){
   scrollRaf=0;
   if(shown)setState(stateFor(document.elementFromPoint(mx,my)));
  });
 },{passive:true});
})();
/* ===== actual certificates: full-screen lightbox =====
   Card thumbnails are Augustine's real certificates extracted
   as-is from his CV. Click/tap zooms the certificate to fill
   the page; on laptop clicking the open certificate closes it,
   on phone tap again toggles a larger readable size with
   scroll (pinch zoom stays native), Esc/backdrop/× closes,
   focus returns to the card button.
   Smooth open/close: backdrop, certificate and close button are
   separate layers animated with transform/opacity only on a
   long premium ease, started two frames after the hidden state
   is painted so the curve always runs instead of snapping.
   The frame is sized from the certificate's own aspect ratio
   before it is shown, with the already-cached thumbnail
   underneath, and the full image fades in over it only once
   decoded, so nothing collapses, pops, flashes white or shifts
   layout. Certificates are warmed before the tap: laptop warms
   the set when the grid nears; phone warms them one at a time
   at low priority (never all at once, which saturated a slow
   connection and queued the tapped certificate behind the
   other five), and the touched certificate always jumps ahead.
   On close the scroll lock and image are held until the fade
   has finished, so the page does not jump back mid-fade and
   the certificate never vanishes early. Certificate and
   backdrop share one duration: the certificate stays solid
   while it shrinks onto the thumbnail restored solid
   underneath it, the backdrop holds dark until it lands,
   then lifts as the certificate fades, so the card is never
   blank, ghosted or popping back after a delay. Reopening
   during the close fade cancels the close.
   Swipe to exit (phone, fit view only): a vertical drag follows
   the finger with slight resistance, the certificate eases
   down in scale and the backdrop fades as it moves. Past the
   distance threshold, or with a clear flick, it flies out in
   the swipe direction and closes; below it, it springs back
   and settles. When zoomed, the same drag pans the readable
   certificate natively instead, so reading is never hijacked.
   A drag never becomes a tap-to-zoom click. */
(function(){
 var lb=document.getElementById("certLightbox");
 if(!lb)return;
 var img=document.getElementById("certLbImg"),
     closeBtn=document.getElementById("certLbClose"),
     backdrop=document.getElementById("certLbBackdrop"),
     scroller=document.getElementById("certLbScroll"),fig=lb.querySelector(".cert-lb-fig"),
     lastFocus=null,closeTimer=0,springTimer=0,seq=0,closing=false,
     gesture=null,suppressClickUntil=0;
 /* real pixel size of each full certificate */
 var DIMS={"cert-nebosh":[1500,2136],"cert-iosh":[1500,2128],
  "cert-safety-officer":[1500,1060],"cert-work-at-height":[1500,1060],
  "cert-first-aid":[1500,1056],"cert-fire-warden":[1500,1056]};
 var warmed={};
 /* phone gets a lighter 1200px certificate (still readable fit
    and zoomed); laptop keeps the 1500px full file */
 function certSrc(slug,phone){
  return "assets/"+slug+(phone?"-phone":"-full")+".webp";
 }
 function isPhone(){return window.innerWidth<=860}
 function reduced(){
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 }
 function clearInline(){
  fig.style.transform="";fig.style.opacity="";fig.style.transition="";
  backdrop.style.opacity="";backdrop.style.transition="";
 }
 /* Bring the source thumbnail back solid underneath the
    lightbox, while the backdrop still covers the page (or, in
    a swipe, while it is lifting), so the card underneath is
    always whole when it is revealed. */
 function restoreThumb(){
  document.querySelectorAll(".cert-src-hidden").forEach(function(b){
   b.classList.remove("cert-src-hidden")});
 }
 function warm(slug,urgent,done){
  if(!slug){if(done)done();return}
  var im=warmed[slug];
  if(im){
   if(done){
    if(im.complete)done();
    else{
     im.addEventListener("load",done,{once:true});
     im.addEventListener("error",done,{once:true});
    }
   }
   return;
  }
  im=new Image();warmed[slug]=im;
  im.decoding="async";im.loading="eager";im.fetchPriority="high";
  try{im.fetchPriority=urgent?"high":"low"}catch(e){}
  if(done){
   im.addEventListener("load",done,{once:true});
   im.addEventListener("error",done,{once:true});
  }
  im.src=certSrc(slug,isPhone());
  if(im.decode)im.decode().catch(function(){});
 }
 function warmFrom(e){
  var btn=e.target.closest?e.target.closest(".cert-view-btn"):null;
  if(btn)warm(btn.getAttribute("data-cert"),true);
 }
 document.addEventListener("pointerover",warmFrom,{passive:true});
 document.addEventListener("pointerdown",warmFrom,{passive:true});
 document.addEventListener("touchstart",warmFrom,{passive:true});
 document.addEventListener("focusin",warmFrom,{passive:true});
 /* Warm the set when a certificate grid nears, so the tapped
    certificate is already decoded and the opening curve carries
    one settled image instead of decoding mid-animation. Laptop
    staggers all six; phone goes strictly one at a time at low
    priority, so a slow connection is never saturated. */
 if(!liteConn&&"IntersectionObserver" in window){
  var warmStarted=false;
  var warmIO=new IntersectionObserver(function(entries){
   entries.forEach(function(en){
    if(!en.isIntersecting||warmStarted)return;
    warmStarted=true;warmIO.disconnect();
    var slugs=Object.keys(DIMS);
    if(!isPhone()&&window.matchMedia("(hover:hover)").matches){
     slugs.forEach(function(slug,i){
      setTimeout(function(){warm(slug)},i*300);
     });
    }else{
     (function next(i){
      if(i>=slugs.length)return;
      warm(slugs[i],false,function(){setTimeout(function(){next(i+1)},200)});
     })(0);
    }
   });
  },{rootMargin:(isPhone()?"240px":"700px")+" 0px"});
  ["homeReviews","allReviews"].forEach(function(id){
   var el=document.getElementById(id);if(el)warmIO.observe(el);
  });
 }
 /* FLIP: the certificate grows from the tapped thumbnail and
    shrinks back into it. Uniform scale by width (the thumbnail
    crop and the full certificate have different aspects, so a
    non-uniform scale would distort the document). */
 function flipTransform(btn){
  if(!btn)return null;
  var t=btn.getBoundingClientRect();
  if(t.width<10||t.bottom<0||t.top>window.innerHeight)return null;
  var fw=scroller.offsetWidth,fh=scroller.offsetHeight;
  if(fw<10||fh<10)return null;
  var dx=(t.left+t.width/2)-window.innerWidth/2,
      dy=(t.top+t.height/2)-window.innerHeight/2,
      sc=Math.max(.08,Math.min(1,t.width/fw));
  return "translate3d("+dx+"px,"+dy+"px,0) scale("+sc+")";
 }
 function open(btn){
  var slug=btn.getAttribute("data-cert"),dim=DIMS[slug]||[1500,1056],my=++seq;
  var thumbRect=btn.getBoundingClientRect();
  clearTimeout(closeTimer);clearTimeout(springTimer);
  closing=false;gesture=null;suppressClickUntil=0;
  lb.classList.remove("closing","zoomed","img-ready","dragging","show");
  clearInline();
  lastFocus=btn;
  if(typeof cancelGlide==="function")cancelGlide();
  lb.style.setProperty("--cert-ratio",String(dim[0]/dim[1]));
  scroller.style.backgroundImage='url("assets/'+slug+'-thumb.webp")';
  scroller.scrollTop=0;scroller.scrollLeft=0;
  img.width=dim[0];img.height=dim[1];
  img.alt="Actual certificate: "+btn.getAttribute("data-cert-title")+", Augustine Muhuta";
  lb.setAttribute("aria-label",btn.getAttribute("data-cert-title")+" certificate");
  /* Reveal must never depend on decode() alone: on phone
     browsers that promise can stay pending for an image that
     started loading while the lightbox was display:none,
     leaving a loaded certificate invisible at opacity 0.
     Whichever arrives first reveals it: the load event, a
     settled decode, an already-complete image, or a short
     safety timeout. Revealing early is safe because an image
     still loading paints nothing, so the thumbnail underneath
     stays visible until the full certificate paints over it. */
  var revealed=false,retried=false,revealTimer=0;
  function reveal(){
   if(my!==seq||revealed)return;
   revealed=true;clearTimeout(revealTimer);
   lb.classList.add("img-ready");
  }
  function fail(){
   if(my!==seq||retried)return;
   retried=true;clearTimeout(revealTimer);
   /* one retry with the other size before giving up; if that
      also fails the thumbnail stays up instead of a broken
      image icon */
   img.onload=reveal;
   img.onerror=function(){clearTimeout(revealTimer)};
   img.src=certSrc(slug,!isPhone());
   revealTimer=setTimeout(function(){
    if(img.complete&&img.naturalWidth)reveal();
   },2500);
  }
  img.onload=reveal;
  img.onerror=fail;
  try{img.fetchPriority="high"}catch(e){}
  img.loading="eager";
  /* Show the frame first so the browser treats the certificate
     as visible, high-priority content and starts its load,
     then start the opening curve two frames later: the closed
     state is painted first, so the ease always runs cleanly
     instead of being folded into the first paint. */
  lb.hidden=false;
  document.documentElement.classList.add("cert-open");
  /* FLIP start: pin the frame exactly over the thumbnail, hide
     the thumbnail itself, then release to the settled state on
     the existing premium curve two frames later (below). */
  var flipFrom=null;
  if(!reduced()&&thumbRect.width>=10){
   flipFrom=flipTransform(btn);
   if(flipFrom){
    document.querySelectorAll(".cert-src-hidden").forEach(function(b){
     b.classList.remove("cert-src-hidden")});
    btn.classList.add("cert-src-hidden");
    fig.style.transition="none";
    fig.style.transform=flipFrom;
    fig.style.opacity="1";
    void fig.offsetWidth;/* commit the thumbnail position */
   }
  }
  img.src=certSrc(slug,isPhone());
  if(img.complete&&img.naturalWidth)reveal();
  else if(img.decode)img.decode().then(reveal,function(){
   if(img.complete&&img.naturalWidth)reveal();
  });
  revealTimer=setTimeout(reveal,900);
  requestAnimationFrame(function(){
   requestAnimationFrame(function(){
    if(my!==seq||closing||lb.hidden)return;
    if(img.complete&&img.naturalWidth)reveal();
    if(flipFrom){fig.style.transition="";fig.style.transform="";
     fig.style.opacity=""}
    lb.classList.add("show");
    closeBtn.focus({preventScroll:true});
   });
  });
 }
 /* dir 0: button/backdrop/Esc close, certificate sinks gently.
    dir ±1: swipe close, certificate flies out the way it was
    swiped, at a pace set by the flick. */
 function close(dir,dy,vy){
  if(lb.hidden||closing)return;
  closing=true;seq++;gesture=null;
  clearTimeout(springTimer);
  lb.classList.remove("show","zoomed","dragging");
  lb.classList.add("closing");
  /* One shared duration for certificate, backdrop and thumbnail
     return, so nothing finishes early and leaves a blank card
     waiting, and nothing is cut off mid-flight. Cleanup runs a
     beat after the visuals complete, when the lightbox is
     already fully transparent over the restored page. */
  var dur=reduced()?0:(isPhone()?480:460),wait=dur?dur+30:30;
  if(dir&&!reduced()){
   /* gentle push out: the flight continues at the finger's pace
      and decelerates softly as it fades, never snapping away.
      The thumbnail is already back underneath (restored as the
      drag began), so the page it reveals is whole. */
   restoreThumb();
   var travel=Math.max(window.innerHeight*.9,Math.abs(dy||0)+window.innerHeight*.45);
   wait=Math.round(Math.max(380,Math.min(580,
    (travel-Math.abs(dy||0))/Math.max(Math.abs(vy||0),.85))));
   fig.style.transition="transform "+wait+"ms cubic-bezier(.33,.66,.36,1),opacity "+Math.round(wait*.85)+"ms cubic-bezier(.16,1,.3,1)";
   backdrop.style.transition="opacity "+wait+"ms cubic-bezier(.16,1,.3,1)";
   void fig.offsetWidth; /* commit the flight transition first */
   fig.style.transform="translate3d(0,"+(dir*travel)+"px,0) scale(.94)";
   fig.style.opacity="0";
   backdrop.style.opacity="0";
  }else{
   /* shrink back into the card thumbnail when it is on screen;
      otherwise the existing gentle sink */
   var flipTo=reduced()?null:flipTransform(lastFocus);
   if(flipTo){
    /* Stay solid for the whole shrink and fade only over the
       final 180ms: a landing, not a vanish followed by the
       card popping back. The thumbnail is restored solid
       underneath at once, and the backdrop holds dark while
       the certificate shrinks onto it, then lifts over the
       final stretch as the certificate fades, revealing a
       whole thumbnail. No blank card, no duplicate showing
       through, no delayed pop, and nothing depends on a timer
       or a delayed transition staying in step. */
    fig.style.transition="transform "+dur+"ms var(--cert-ease),opacity 180ms var(--cert-ease) "+(dur-180)+"ms";
    backdrop.style.transition="opacity "+(dur-200)+"ms var(--cert-ease) 200ms";
    void fig.offsetWidth;
    fig.style.transform=flipTo;
    fig.style.opacity="0";
    backdrop.style.opacity="0";
    restoreThumb();
   }else{
    /* thumbnail off screen: restore it under the fading
       backdrop at once, and sync the sink to the backdrop */
    restoreThumb();
    if(dur){
     fig.style.transition="transform "+dur+"ms var(--cert-ease),opacity "+(dur-40)+"ms var(--cert-ease)";
     backdrop.style.transition="opacity "+(dur-200)+"ms var(--cert-ease) 200ms";
     void fig.offsetWidth;
     backdrop.style.opacity="0";
    }else clearInline();
   }
  }
  closeTimer=setTimeout(function(){
   lb.hidden=true;closing=false;
   lb.classList.remove("closing","img-ready","dragging");
   clearInline();
   document.documentElement.classList.remove("cert-open");
   img.removeAttribute("src");img.onload=null;img.onerror=null;
   scroller.style.backgroundImage="";
   restoreThumb();
   var ae=document.activeElement;
   if(lastFocus&&(!ae||ae===document.body||lb.contains(ae)))
    lastFocus.focus({preventScroll:true});
  },wait);
 }
 function springBack(){
  lb.classList.remove("dragging");
  if(reduced()){
   if(lastFocus&&!closing)lastFocus.classList.add("cert-src-hidden");
   clearInline();return;
  }
  fig.style.transition="transform .68s cubic-bezier(.22,1.12,.36,1),opacity .5s cubic-bezier(.16,1,.3,1)";
  backdrop.style.transition="opacity .55s cubic-bezier(.16,1,.3,1)";
  void fig.offsetWidth; /* commit the spring transition first */
  fig.style.transform="translate3d(0,0,0) scale(1)";
  fig.style.opacity="1";
  backdrop.style.opacity="1";
  clearTimeout(springTimer);
  springTimer=setTimeout(function(){
   if(gesture||closing||lb.hidden)return;
   clearInline();
   /* the thumbnail came back under the lifting backdrop during
      the drag; hide it again only now, once the backdrop has
      settled back to dark, so it never vanishes from a card
      the page can still see through */
   if(lastFocus)lastFocus.classList.add("cert-src-hidden");
  },720);
 }
 /* ---- swipe up or down to exit (touch/pen, fit view only) ---- */
 lb.addEventListener("pointerdown",function(e){
  if(lb.hidden||closing||lb.classList.contains("zoomed"))return;
  if(e.pointerType==="mouse"||e.target===closeBtn)return;
  if(gesture){ /* second finger: hand over to pinch, settle back */
   gesture=null;suppressClickUntil=performance.now()+400;springBack();return;
  }
  clearTimeout(springTimer);
  /* Freeze the certificate exactly where it is (mid-opening or
     mid-spring included), so the drag picks it up with no jump. */
  var cs=getComputedStyle(fig),m=/matrix\(([^)]+)\)/.exec(cs.transform||""),
      parts=m?m[1].split(",").map(parseFloat):null;
  gesture={
   id:e.pointerId,startX:e.clientX,startY:e.clientY,dy:0,
   decided:false,dragging:false,dead:false,
   baseY:parts?parts[5]:0,baseScale:parts?parts[0]:1,
   baseOpacity:parseFloat(cs.opacity)||0,
   samples:[{y:e.clientY,t:e.timeStamp}]
  };
  fig.style.transform="translate3d(0,"+gesture.baseY+"px,0) scale("+gesture.baseScale+")";
  fig.style.opacity=String(gesture.baseOpacity);
  fig.style.transition="";
  backdrop.style.opacity=String(parseFloat(getComputedStyle(backdrop).opacity)||0);
  backdrop.style.transition="";
  lb.classList.add("dragging");
 },{passive:true});
 lb.addEventListener("pointermove",function(e){
  var g=gesture;
  if(!g||e.pointerId!==g.id||g.dead)return;
  var dx=e.clientX-g.startX,dy=e.clientY-g.startY;
  g.samples.push({y:e.clientY,t:e.timeStamp});
  while(g.samples.length>2&&e.timeStamp-g.samples[0].t>120)g.samples.shift();
  if(!g.decided){
   if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;
   g.decided=true;
   if(Math.abs(dy)<=Math.abs(dx)*1.15){g.dead=true;return}
   g.dragging=true;
   /* page is about to show through the lifting backdrop:
      crossfade the thumbnail back in now, while the backdrop
      is still dark, so the card underneath is never blank */
   restoreThumb();
   try{lb.setPointerCapture(e.pointerId)}catch(err){}
  }
  if(!g.dragging)return;
  e.preventDefault();
  g.dy=dy;
  var ady=Math.abs(dy);
  fig.style.transform="translate3d(0,"+(g.baseY+dy*.94)+"px,0) scale("+
   (g.baseScale-Math.min(ady/2200,.055))+")";
  fig.style.opacity=String(g.baseOpacity*(1-Math.min(ady/1000,.16)));
  backdrop.style.opacity=String(1-Math.min(ady/430,.74));
 },{passive:false});
 function endGesture(e,cancelled){
  var g=gesture;
  if(!g||e.pointerId!==g.id)return;
  gesture=null;
  if(cancelled)suppressClickUntil=performance.now()+400;
  if(!g.dragging){ /* a tap: settle any frozen opening, tap handles zoom */
   if(lb.classList.contains("dragging"))springBack();
   return;
  }
  suppressClickUntil=performance.now()+400;
  if(cancelled){springBack();return}
  g.samples.push({y:e.clientY,t:e.timeStamp});
  while(g.samples.length>2&&e.timeStamp-g.samples[0].t>90)g.samples.shift();
  var first=g.samples[0],last=g.samples[g.samples.length-1],
      dt=last.t-first.t,vy=dt>0?(last.y-first.y)/dt:0,dy=g.dy;
  if(Math.abs(dy)>=100||
     (Math.abs(dy)>=40&&Math.abs(vy)>=.42&&(vy>0)===(dy>0))){
   close(dy>0?1:-1,dy,vy);
  }else{
   springBack();
  }
 }
 lb.addEventListener("pointerup",function(e){endGesture(e,false)},{passive:true});
 lb.addEventListener("pointercancel",function(e){endGesture(e,true)},{passive:true});
 document.addEventListener("click",function(e){
  var btn=e.target.closest?e.target.closest(".cert-view-btn"):null;
  if(btn){open(btn);return}
  if(lb.hidden||closing)return;
  if(performance.now()<suppressClickUntil&&lb.contains(e.target))return;
  if(e.target===closeBtn||e.target===lb||e.target===backdrop||
     e.target===scroller||e.target===fig)close(0);
 });
 /* Laptop: clicking the open certificate closes it. Phone:
    tap-to-zoom anchored on the tapped point, so the part being
    read stays under the finger instead of jumping to a corner;
    a drag that scrolled the zoomed certificate, or swiped at
    fit view, is not a tap */
 var downX=0,downY=0;
 img.addEventListener("pointerdown",function(e){downX=e.clientX;downY=e.clientY},{passive:true});
 img.addEventListener("click",function(e){
  if(performance.now()<suppressClickUntil)return;
  if(Math.abs(e.clientX-downX)>8||Math.abs(e.clientY-downY)>8)return;
  if(!isPhone()){close(0);return}
  var sr=scroller.getBoundingClientRect();
  if(lb.classList.contains("zoomed")){
   lb.classList.remove("zoomed");
   scroller.scrollTop=0;scroller.scrollLeft=0;
   return;
  }
  var fx=(e.clientX-sr.left+scroller.scrollLeft)/Math.max(1,img.offsetWidth),
      fy=(e.clientY-sr.top+scroller.scrollTop)/Math.max(1,img.offsetHeight);
  lb.classList.add("zoomed");
  scroller.scrollLeft=fx*img.offsetWidth-(e.clientX-sr.left);
  scroller.scrollTop=fy*img.offsetHeight-(e.clientY-sr.top);
 });
 document.addEventListener("keydown",function(e){
  if(lb.hidden)return;
  if(e.key==="Escape")close(0);
  if(e.key==="Tab"){e.preventDefault();closeBtn.focus({preventScroll:true})}
 });
})();

/* Phone swipe navigation (ROOTS, 2026-12-28): swipe left goes to
   the next menu item, swipe right to the previous, in menu order
   Home, Expertise, Experience, About, Certifications, Insights,
   Contact (detail pages count as their menu section). Built to
   never fight scrolling or other gestures: phone widths only,
   one finger, edge zones left to the browser back gesture, and
   the swipe must prove itself horizontal early (a mostly-vertical
   start cancels it, so page scroll is untouched; listeners are
   passive and never preventDefault). Swipes starting on the
   project strip, certificates or certificate viewer, the header,
   the open menu, the intro, form fields, or anything that itself
   scrolls sideways are ignored. Feedback is subtle: a short
   haptic tick where supported and a small pill naming the page.
   The click a swipe would otherwise fire on release is swallowed. */
(function(){
 var ORDER=[["home","Home"],["services","Expertise"],["clients","Experience"],
  ["about","About"],["reviews","Certifications"],["insights","Insights"],
  ["contact","Contact"]];
 var pill=null,pillTimer=0,suppressClickUntil=0;
 function showPill(text){
  if(!pill){pill=document.createElement("div");pill.className="swipe-pill";
   pill.setAttribute("aria-hidden","true");document.body.appendChild(pill)}
  pill.textContent=text;
  pill.classList.remove("on");void pill.offsetWidth;pill.classList.add("on");
  clearTimeout(pillTimer);
  pillTimer=setTimeout(function(){pill.classList.remove("on")},1100)}
 function buzz(pattern){try{if(navigator.vibrate)navigator.vibrate(pattern)}catch(e){}}
 function currentIndex(){
  var v=document.body.getAttribute("data-view")||"home";
  if(v==="service")v="services";
  if(v==="insight")v="insights";
  for(var i=0;i<ORDER.length;i++)if(ORDER[i][0]===v)return i;
  return -1}
 /* swipe guide dots: mark the current page, dim the chevron
    toward whichever end has no page beyond it */
 function updateGuide(){
  var guide=document.getElementById("swipeGuide");if(!guide)return;
  var i=currentIndex();
  guide.style.visibility=i<0?"hidden":"";
  guide.style.opacity=i<0?"0":"";
  if(i<0)i=0;
  var dots=guide.querySelectorAll(".sg-dots i");
  for(var d=0;d<dots.length;d++)dots[d].classList.toggle("on",d===i);
  var label=guide.querySelector(".sg-label");if(label)label.textContent=ORDER[i][1];
  var bar=document.querySelector("#pageProgress span");if(bar)bar.style.width=((i+1)/ORDER.length*100)+"%";
  var prev=guide.querySelector(".sg-prev"),next=guide.querySelector(".sg-next");
  if(prev)prev.classList.toggle("sg-dim",i<=0);
  if(next)next.classList.toggle("sg-dim",i>=ORDER.length-1)}
 updateGuide();
 window.addEventListener("hashchange",function(){setTimeout(updateGuide,60)});
 if(window.MutationObserver&&document.body){
  new MutationObserver(updateGuide).observe(document.body,
   {attributes:true,attributeFilter:["data-view"]})}
 function blocked(target){
  if(!target||!target.closest)return true;
  if(target.closest("#marqWrap,#certLightbox,.cert-view-btn,header.site,"+
   "#amIntro,input,textarea,select,[contenteditable],[data-no-swipe]"))return true;
  var nav=document.getElementById("mainNav");
  if(nav&&nav.classList.contains("open"))return true;
  var el=target;
  while(el&&el!==document.body){
   if(el.scrollWidth>el.clientWidth+4){
    var ox=getComputedStyle(el).overflowX;
    if(ox==="auto"||ox==="scroll")return true}
   el=el.parentElement}
  return false}
 var sx=0,sy=0,st=0,tracking=false,cancelled=false;
 document.addEventListener("touchstart",function(e){
  tracking=false;cancelled=false;
  if(window.innerWidth>860||e.touches.length!==1)return;
  var t=e.touches[0];
  if(t.clientX<24||t.clientX>window.innerWidth-24)return;
  if(blocked(e.target))return;
  if(currentIndex()<0)return;
  sx=t.clientX;sy=t.clientY;st=performance.now();tracking=true;
 },{passive:true});
 document.addEventListener("touchmove",function(e){
  if(!tracking||cancelled)return;
  if(e.touches.length!==1){cancelled=true;return}
  var dx=e.touches[0].clientX-sx,dy=e.touches[0].clientY-sy;
  /* vertical intent first: it is a scroll, never a page swipe */
  if(Math.abs(dy)>24&&Math.abs(dy)>Math.abs(dx))cancelled=true;
 },{passive:true});
 document.addEventListener("touchend",function(e){
  if(!tracking||cancelled||e.changedTouches.length!==1){tracking=false;return}
  tracking=false;
  var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
  if(performance.now()-st>600)return;
  if(Math.abs(dx)<64||Math.abs(dx)<2.2*Math.abs(dy))return;
  var i=currentIndex();if(i<0)return;
  var next=i+(dx<0?1:-1);
  suppressClickUntil=performance.now()+400;
  if(next<0||next>=ORDER.length){
   buzz([8,50,8]);
   showPill(ORDER[i][1]+(next<0?" · first page":" · last page"));
   return}
  buzz(10);
  showPill((dx<0?"":"← ")+ORDER[next][1]+(dx<0?" →":""));
  var href="#"+({services:"expertise",clients:"experience",reviews:"certifications"}[ORDER[next][0]]||ORDER[next][0]);
  pendingNav={href:href,fresh:true,at:Date.now()};
  routeNavyOn();
  location.hash=href;
 },{passive:true});
 document.addEventListener("touchcancel",function(){tracking=false},{passive:true});
 document.addEventListener("click",function(e){
  if(performance.now()<suppressClickUntil){e.preventDefault();e.stopPropagation()}
 },true);
})();

};
(function(){var ran=false;window.__amRunMain=function(){if(ran)return;ran=true;window.__amMain()};
var intro=document.documentElement.classList.contains("am-intro");
if(!intro)window.__amRunMain();
else{
 /* timing: app parse/init waits until the doors have parted
    and the hero has settled, so nothing competes with the intro.
    A first tap or key loads it at once. */
 var load=function(){window.__amRunMain()};
 window.addEventListener("pointerdown",load,{once:true});
 window.addEventListener("keydown",load,{once:true});
 setTimeout(load,window.innerWidth<=860?4350:4550);
}})();

/* CV download: a plain <a download target="_blank"> is silently
   blocked inside sandboxed app frames, so fetch the PDF and save it
   from a blob URL instead. If the fetch fails, open the PDF in a new
   tab. The anchor keeps its real href + download name, so no-JS and
   GitHub Pages still work natively. Bound immediately, not after the
   intro, so the button works from the first tap. */
(function(){
 function toast(href,msgText){
  var old=document.getElementById("cvToast");
  if(old)old.remove();
  var t=document.createElement("div");
  t.id="cvToast";t.setAttribute("role","status");
  t.style.cssText="position:fixed;left:50%;bottom:calc(18px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));transform:translateX(-50%);z-index:9999;display:flex;gap:14px;align-items:center;background:#14213d;color:#fff;font:500 14px/1.4 system-ui,sans-serif;padding:12px 18px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.35);max-width:calc(100vw - 32px)";
  var msg=document.createElement("span");
  msg.textContent=msgText||"CV download started.";
  msg.style.cssText="white-space:nowrap";
  var open=document.createElement("a");
  open.href=href;open.target="_blank";open.rel="noopener";
  open.textContent="Open CV instead";
  open.style.cssText="color:#f5b04c;font-weight:700;text-decoration:underline;white-space:nowrap";
  t.appendChild(msg);t.appendChild(open);
  document.body.appendChild(t);
  setTimeout(function(){if(t.parentNode)t.remove()},9000);
 }
 document.addEventListener("click",function(e){
  var a=e.target.closest?e.target.closest("a.cv-download"):null;
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button>0)return;
  e.preventDefault();
  var href=a.getAttribute("href");
  var name=a.getAttribute("download")||"Augustine-Muhuta-CV.pdf";
  fetch(href).then(function(r){
   if(!r.ok)throw new Error(r.status);
   return r.blob();
  }).then(function(blob){
   var url=URL.createObjectURL(new Blob([blob],{type:"application/pdf"}));
   var tmp=document.createElement("a");
   tmp.href=url;tmp.download=name;
   document.body.appendChild(tmp);
   tmp.click();tmp.remove();
   setTimeout(function(){URL.revokeObjectURL(url)},4000);
   toast(href);
  }).catch(function(){
   if(!window.open(href,"_blank","noopener"))toast(href,"Open the CV here.");
  });
 });
})();

/* Whole expertise card click (ROOTS, 2026-12-31) */
(function(){
 function arm(root){
  (root||document).querySelectorAll(".svc-grid .card").forEach(function(c){
   if(!c.hasAttribute("tabindex"))c.setAttribute("tabindex","0");
  });
 }
 arm(document);
 if("MutationObserver" in window){
  var mo=new MutationObserver(function(ms){
   ms.forEach(function(m){m.addedNodes.forEach(function(n){
    if(n.nodeType===1&&n.querySelector)arm(n);});});});
  mo.observe(document.body,{childList:true,subtree:true});
 }
 function openCard(card){
  var a=card.querySelector("a.more[href]");if(!a)return false;
  location.hash=a.getAttribute("href");return true;
 }
 document.addEventListener("click",function(e){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button>0)return;
  if(e.target.closest("a,button,summary,label,input,select,textarea"))return;
  var card=e.target.closest?e.target.closest(".svc-grid .card"):null;
  if(card)openCard(card);
 });
 document.addEventListener("keydown",function(e){
  var card=e.target.classList&&e.target.classList.contains("card")&&
   e.target.closest(".svc-grid")?e.target:null;
  if(card&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openCard(card);}
 });
})();

/* preload expertise detail image on intent (hover/touch) so detail opens instant */
document.addEventListener("pointerdown",function(e){
 var a=e.target.closest&&e.target.closest('a[href^="#expertise/"]');if(!a)return;
 var id=a.getAttribute("href").split("/")[1];
 SERVICES.forEach(function(x){if(x.id===id&&x.img2){
  var m=/^assets\/([a-z0-9-]+)\.jpg$/.exec(x.img2);if(!m)return;
  var im=new Image();im.src="assets/"+m[1]+"-960.webp"}})},true);
