const menuButton=document.querySelector(".menu");const nav=document.querySelector(".nav");menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"×":"☰"});nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false");if(menuButton)menuButton.textContent="☰"}));document.getElementById("year").textContent=new Date().getFullYear();const enquiryForm=document.getElementById("enquiry");
enquiryForm?.addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const button=form.querySelector('button[type="submit"]');
  const status=document.getElementById("form-status");
  const data=Object.fromEntries(new FormData(form).entries());
  if(button){button.disabled=true;button.textContent="Sending enquiry…"}
  if(status)status.textContent="Sending your enquiry securely…";
  try{
    const response=await fetch("/api/send-enquiry",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(data)
    });
    const result=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(result.error||"We couldn't send your enquiry. Please try again.");
    form.reset();
    if(status)status.textContent="Thank you. Your enquiry has been sent to Jupiter Railtech Infra.";
  }catch(error){
    if(status)status.textContent=error.message||"Something went wrong. Please call us or email Jupiterailtech@gmail.com.";
  }finally{
    if(button){button.disabled=false;button.innerHTML='Send enquiry <b>↗</b>'}
  }
});
