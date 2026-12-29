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
 $("schools").replaceChildren(...p.education.map(x=>{const item=el("div",null,"timeline-entry");item.append(el("small",x.period),el("h3",x.degree),el("p",x.school));return item;}));
 const resume=safeUrl(p.resume);$("resumeLink").hidden=!resume;if(resume){$("resumeLink").href=resume;$("resumeLink").setAttribute("download","");}fill("resumeStatus",resume?"Download my latest résumé as a PDF.":"Résumé coming soon.");
 $("links").replaceChildren(...p.links.map(socialLink));
 renderProjects();
}
function renderProjects(){
 const categories=["All",...new Set(p.projects.map(x=>x.category))];
 $("filters").replaceChildren(...categories.map(c=>{const b=el("button",c);b.type="button";b.setAttribute("aria-pressed",String(c===filter));b.onclick=()=>{filter=c;renderProjects();[...$("filters").children].find(n=>n.textContent===c)?.focus();};return b;}));
 $("projects").replaceChildren(...p.projects.filter(x=>filter==="All"||x.category===filter).map(x=>{const card=el("article",null,"card project"),art=el("div",null,"project-visual"),meta=el("div",null,"project-meta"),button=el("button","Learn more ↗","details");art.setAttribute("aria-hidden","true");art.append(el("span",x.icon));meta.append(el("span",x.category));button.type="button";button.onclick=()=>{const d=$("dialogContent");d.replaceChildren(el("h2",x.title),el("p",view==="technical"?x.technical:x.summary),el("p",x.details),tags(x.tags));$("projectDialog").showModal();};card.append(art,meta,el("h3",x.title),el("p",view==="technical"?x.technical:x.summary),tags(x.tags),button);return card;}));
}
document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{view=b.dataset.view;render();});
$("closeDialog").onclick=()=>$("projectDialog").close();
$("projectDialog").addEventListener("click",e=>{if(e.target===$("projectDialog"))$("projectDialog").close();});
function theme(t){document.documentElement.dataset.theme=t;$("theme").textContent=t==="dark"?"☼":"☾";$("theme").setAttribute("aria-label","Switch to "+(t==="dark"?"light":"dark")+" theme");try{localStorage.setItem("portfolio-theme",t);}catch{}}
let preferred="dark";try{preferred=localStorage.getItem("portfolio-theme")||"dark";}catch{}theme(preferred==="light"?"light":"dark");$("theme").onclick=()=>theme(document.documentElement.dataset.theme==="dark"?"light":"dark");
render();

function socialLink({label,url}) {
  const icons = {
    LinkedIn: '<rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor"/><g fill="var(--tile)"><circle cx="7" cy="7" r="1.55"/><path d="M5.6 10h2.8v8.5H5.6zM10.3 10H13v1.2c1.7-2.6 6-2.1 6 2.2v5.1h-2.8v-4.7c0-2.3-3.1-2.3-3.1.2v4.5h-2.8z"/></g>',
    GitHub: '<path fill="currentColor" d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.39-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.03 1.12a10.4 10.4 0 0 1 5.5 0c2.1-1.42 3.02-1.12 3.02-1.12.6 1.51.22 2.63.11 2.91.71.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.02 5.43.4.35.75 1.02.75 2.06v3c0 .29.2.64.76.53A11 11 0 0 0 12 1Z"/>',
    Instagram: '<g stroke="currentColor" stroke-width="2" fill="none"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.5"/></g><circle fill="currentColor" cx="17.8" cy="6.3" r="1.3"/>',
    X: '<path fill="currentColor" fill-rule="evenodd" d="M2 3h6.4l4.9 6.5L19 3h2.5l-7 8 7.5 10h-6.4l-5.3-7.1L4 21H1.5l7.6-8.6zm3.5 1.8 11 14.4h2L7.5 4.8Z"/>'
  };
  const href = url && url !== "#" ? safeUrl(url) : null;
  const item = el(href ? "a" : "span",null,"social");
  if(href){item.href=href;item.target="_blank";item.rel="noopener noreferrer";}
  else {item.setAttribute("role","link");item.setAttribute("aria-disabled","true");}
  const glyph=el("span",null,"social-icon");
  glyph.setAttribute("aria-hidden","true");
  if(Object.hasOwn(icons,label)) glyph.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26">'+icons[label]+'</svg>';
  else glyph.textContent="↗";
  item.append(glyph,el("span",label),el("small",href?"Open ↗":"Coming soon"));
  return item;
}
