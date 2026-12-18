const root=document.documentElement;
const langButton=document.getElementById("lang");
const translatables=[...document.querySelectorAll("[data-en][data-ar]")];
let currentLang="en";
function setLanguage(lang){
  currentLang=lang;
  root.lang=lang;
  root.dir=lang==="ar"?"rtl":"ltr";
  translatables.forEach(el=>{
    const value=el.dataset[lang];
    if(value!==undefined){
      if(el.children.length===0)el.textContent=value;
      else el.innerHTML=value;
    }
  });
  document.querySelectorAll("[data-placeholder-en]").forEach(el=>el.placeholder=el.dataset["placeholder-"+lang]);
  langButton.textContent=lang==="en"?"عربي":"English";
  langButton.setAttribute("aria-label",lang==="en"?"Switch to Arabic":"Switch to English");
}
langButton.addEventListener("click",()=>setLanguage(currentLang==="en"?"ar":"en"));

const themeButton=document.getElementById("theme");
themeButton.addEventListener("click",()=>{
  const dark=root.dataset.theme!=="dark";
  if(dark)root.dataset.theme="dark";else delete root.dataset.theme;
  try{localStorage.theme=dark?"dark":"light"}catch(e){}
  themeButton.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
});

const filterButtons=[...document.querySelectorAll("[data-filter]")];
const dishes=[...document.querySelectorAll(".dish-card")];
filterButtons.forEach(button=>button.addEventListener("click",()=>{
  filterButtons.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});
  dishes.forEach(card=>card.hidden=button.dataset.filter!=="all"&&card.dataset.category!==button.dataset.filter);
}));

const backToTop=document.getElementById("back-to-top");
function updateBackToTop(){
  const scrollable=document.documentElement.scrollHeight-window.innerHeight;
  const progress=scrollable>0?window.scrollY/scrollable:0;
  backToTop.classList.toggle("visible",progress>0.5);
}
window.addEventListener("scroll",updateBackToTop,{passive:true});
window.addEventListener("resize",updateBackToTop);
updateBackToTop();
backToTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));

if(document.getElementById("form")){\nconst form=document.getElementById("form");
const status=document.getElementById("status");
const attachment=document.getElementById("attachment");
const fileName=document.getElementById("file-name");
const submitButton=form.querySelector("[type=submit]");
function showStatus(message,type=""){
  status.textContent=message;status.className="form-status"+(type?" "+type:"");
}
const messages={
  sending:["Sending your message…","جارٍ إرسال رسالتك…"],
  success:["Thanks — your message has been sent.","شكراً لك، تم إرسال رسالتك بنجاح."],
  failure:["We couldn't send your message. Please try again.","تعذّر إرسال رسالتك. حاول مرة أخرى."],
  file:["Please choose an image or PDF no larger than 5 MB.","يرجى اختيار صورة أو ملف PDF لا يتجاوز 5 ميغابايت."],
  network:["A connection issue stopped the message. Please try again.","حدثت مشكلة في الاتصال. حاول مرة أخرى."]
};
attachment.addEventListener("change",()=>{
  const file=attachment.files[0];
  fileName.textContent=file?file.name:"";
  if(file&&(file.size>5*1024*1024||(!file.type.startsWith("image/")&&file.type!=="application/pdf"))){
    attachment.value="";fileName.textContent="";showStatus(messages.file[currentLang==="ar"?1:0],"error");
  }else showStatus("");
});
form.addEventListener("submit",async event=>{
  event.preventDefault();
  const file=attachment.files[0];
  if(file&&(file.size>5*1024*1024||(!file.type.startsWith("image/")&&file.type!=="application/pdf"))){
    showStatus(messages.file[currentLang==="ar"?1:0],"error");return;
  }
  submitButton.disabled=true;
  showStatus(messages.sending[currentLang==="ar"?1:0]);
  try{
    const response=await fetch("https://api.web3forms.com/submit",{method:"POST",body:new FormData(form),headers:{Accept:"application/json"}});
    const result=await response.json().catch(()=>({}));
    if(!response.ok||!result.success){
      console.error("Contact form submission failed",response.status,result);
      showStatus(result.message||messages.failure[currentLang==="ar"?1:0],"error");
    }else{
      form.reset();fileName.textContent="";
      showStatus(messages.success[currentLang==="ar"?1:0],"success");
    }
  }catch(error){
    console.error("Contact form network error",error);
    showStatus(messages.network[currentLang==="ar"?1:0],"error");
  }finally{submitButton.disabled=false}
});

}\n\nif("IntersectionObserver"in window){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target)}
  }),{threshold:.08});
  document.querySelectorAll(".section-wrap").forEach(section=>{section.classList.add("reveal");revealObserver.observe(section)});
}
