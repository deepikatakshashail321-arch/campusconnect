async function showMessage(el, text, ok=false) { el.textContent=text; el.className=ok?"message success":"message"; }
const loginForm=document.getElementById("loginForm");
if(loginForm) loginForm.addEventListener("submit",async e=>{
 e.preventDefault(); const msg=document.getElementById("formMessage"); const data=Object.fromEntries(new FormData(loginForm));
 try { const r=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}); const d=await r.json(); if(!r.ok) throw Error(d.message); location.href=d.user.role==="admin"?"/admin.html":"/events.html"; } catch(err){showMessage(msg,err.message);}
});
const registerForm=document.getElementById("registerForm");
if(registerForm) registerForm.addEventListener("submit",async e=>{
 e.preventDefault(); const msg=document.getElementById("formMessage"); const data=Object.fromEntries(new FormData(registerForm));
 try { const r=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)}); const d=await r.json(); if(!r.ok) throw Error(d.message); location.href="/events.html"; } catch(err){showMessage(msg,err.message);}
});