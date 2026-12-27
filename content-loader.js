async function loadPortfolioContent(){
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  try {
    const [sr, pr] = await Promise.all([fetch("content/site.json"), fetch("content/projects.json")]);
    if (!sr.ok || !pr.ok) return;
    const s = await sr.json(), projects = await pr.json();
    const assetPath = v => String(v || "").replace(/^\\//, "");
    const set = (sel, value, html=false) => { const el=document.querySelector(sel); if(el) el[html?"innerHTML":"textContent"]=value ?? ""; };
    document.title = `${s.name || "Portfolio"} — APM Portfolio`;
    const meta=document.querySelector('meta[name="description"]'); if(meta) meta.content=s.headline || "";
    const logo=document.querySelector(".logo"); if(logo) logo.innerHTML=esc(s.name||"AC").split(" ").map(x=>x[0]).join("")+'<span>.</span>';
    const navcta=document.querySelector(".navcta"); if(navcta) navcta.href=`mailto:${s.email}`;
    set(".hero .eyebrow",s.heroEyebrow);
    set(".hero h1",s.heroTitle,true); set(".hero .lead",s.intro);
    set(".manifesto p",s.manifesto,true);
    set("#about .heading h2",s.aboutTitle,true);
    const about=document.querySelector("#about .about");
    if(about) about.innerHTML=(s.aboutParagraphs||[]).map(x=>`<p>${esc(x)}</p>`).join("");
    const img=document.querySelector(".profile img"); if(img && s.photo) img.src=assetPath(s.photo);
    const profile=document.querySelector(".profile p"); if(profile) profile.innerHTML=`${esc(s.name)}<br><small>${esc(s.headline)}</small>`;
    const grid=document.querySelector(".project-grid");
    if(grid) grid.innerHTML=projects.map((p,i)=>`<article class="project"><div class="visual ${esc(p.style||"v1")}"><small>${esc(p.tag)}</small><b>${p.visual||esc(p.title)}</b><span>${String(i+1).padStart(2,"0")} / ${String(projects.length).padStart(2,"0")}</span></div><p class="type">${esc(p.category)}</p><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><a href="${esc(assetPath(p.link))}">${esc(p.linkLabel||"View project ↗")}</a>${p.disclosure?`<small class="disclosure">${esc(p.disclosure)}</small>`:""}</article>`).join("");
    const skills=document.querySelector("#skills .skills");
    if(skills) skills.innerHTML=(s.skills||[]).map(x=>`<div><h3>${esc(x.title)}</h3><p>${esc(x.items)}</p></div>`).join("");
    const cert=document.querySelector(".certgrid");
    if(cert && cert.children[0]) cert.children[0].innerHTML=`<h3>Certifications</h3><p>${(s.certifications||[]).map(esc).join("<br>")}</p>`;
    if(cert && cert.children[1]) cert.children[1].innerHTML=`<h3>Leadership &amp; Activities</h3><p><b>Spectrum Club, Chandigarh University</b><br>${esc(s.leadership)}</p>`;
    const contact=document.querySelector(".contactlinks");
    if(contact) contact.innerHTML=`<a href="mailto:${esc(s.email)}">Email ↗</a><a href="tel:${esc(s.phone)}">${esc(s.phone)} ↗</a><a href="${esc(s.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a href="${esc(s.github)}" target="_blank" rel="noopener">GitHub ↗</a><a href="${esc(assetPath(s.resume))}" download>Resume ↓</a>`;
    const resume=document.querySelector('.actions .under'); if(resume) resume.href=assetPath(s.resume||"assets/resume.pdf");
    const footer=document.querySelector("footer"); if(footer) footer.innerHTML=`© ${new Date().getFullYear()} ${esc(s.name)} <span>PRODUCT THINKING · CUSTOMER INSIGHTS · ANALYTICS</span><a href="#home">BACK TO TOP ↑</a>`;
  } catch(e) { console.warn("Portfolio content could not be loaded; showing built-in fallback.",e); }
}
document.addEventListener("DOMContentLoaded",loadPortfolioContent);
