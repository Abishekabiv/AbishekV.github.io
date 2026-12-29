"use strict";
const p = window.PROFILE, $ = id => document.getElementById(id);
let view = "recruiter", filter = "All";
const el = (tag, text, cls) => { const e = document.createElement(tag); if(text != null)e.textContent=text; if(cls)e.className=cls; return e; };
const fill = (id, value) => $(id).textContent=value;
const tags = items=>{const box=el("div",null,"tags");items.forEach(v=>box.append(el("span",v,"tag")));return box;};
function safeUrl(url) {if(!url)return null; try{const u=new URL(url,location.href);return ["http:","https:","mailto:","file:"].includes(u.protocol)?u.href:null;}catch{return null;}}
function render(){
 fill("name",p.name+".");fill("headline",p.headline);fill("intro",p.intro);fill("footerName",p.name);fill("year",new Date().getFullYear());
 fill("aboutText",p.about[view]);document.querySelectorAll("[data-view]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.view===view)));
 $("focusList").replaceChildren(...p.focus.map(v=>el("li",v)));$("skills").replaceChildren(...p.skills.map(v=>el("span",v,"tag")));
 $("certs").replaceChildren(...(p.certifications.length?p.certifications.map(v=>el("p",v)): [el("p","Certifications will be added here.")]));
 $("timeline").replaceChildren(...(p.experience.length?p.experience.map(x=>{const item=el("div",null,"timeline-entry");item.append(el("small",x.period),el("h3",x.role),el("p",x.company),el("p",view==="technical"&&x.technical?x.technical:x.description));return item;}):[el("p","Professional experience will be added here.")]));
 const resume=safeUrl(p.resume);$("resumeLink").hidden=!resume;if(resume){$("resumeLink").href=resume;$("resumeLink").setAttribute("download","");}fill("resumeStatus",resume?"Download my latest résumé as a PDF.":"Résumé coming soon.");
 $("links").replaceChildren(...p.links.flatMap(l=>{const url=safeUrl(l.url);if(!url)return [];const a=el("a",l.label+" ↗");a.href=url;if(url.startsWith("https:")){a.target="_blank";a.rel="noopener noreferrer";}return [a];}));
 renderProjects();
}
function renderProjects(){
 const categories=["All",...new Set(p.projects.map(x=>x.category))];
 $("filters").replaceChildren(...categories.map(c=>{const b=el("button",c);b.type="button";b.setAttribute("aria-pressed",String(c===filter));b.onclick=()=>{filter=c;renderProjects();[...$("filters").children].find(n=>n.textContent===c)?.focus();};return b;}));
 $("projects").replaceChildren(...p.projects.filter(x=>filter==="All"||x.category===filter).map(x=>{const card=el("article",null,"card project"),art=el("div",null,"project-visual"),meta=el("div",null,"project-meta"),button=el("button","Project details ↗","details");art.setAttribute("aria-hidden","true");art.append(el("span",x.icon));meta.append(el("span",x.category),el("span",x.placeholder?"Preview":"Case study"));button.type="button";button.onclick=()=>{const d=$("dialogContent");d.replaceChildren(el("h2",x.title),el("p",view==="technical"?x.technical:x.summary),el("p",x.details),tags(x.tags));$("projectDialog").showModal();};card.append(art,meta,el("h3",x.title),el("p",view==="technical"?x.technical:x.summary),tags(x.tags),button);return card;}));
}
document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{view=b.dataset.view;render();});
$("closeDialog").onclick=()=>$("projectDialog").close();
$("projectDialog").addEventListener("click",e=>{if(e.target===$("projectDialog"))$("projectDialog").close();});
function theme(t){document.documentElement.dataset.theme=t;$("theme").textContent=t==="dark"?"☼":"☾";$("theme").setAttribute("aria-label","Switch to "+(t==="dark"?"light":"dark")+" theme");try{localStorage.setItem("portfolio-theme",t);}catch{}}
let preferred="dark";try{preferred=localStorage.getItem("portfolio-theme")||"dark";}catch{}theme(preferred==="light"?"light":"dark");$("theme").onclick=()=>theme(document.documentElement.dataset.theme==="dark"?"light":"dark");
render();
