export function initializeNavigation(): void{

  const navLinks = document.querySelectorAll<HTMLAnchorElement>(".nav-link");

  const dashboardPage = document.getElementById("dashboard-page");
  const transactionsPage = document.getElementById("transactions-page");

  navLinks.forEach((link)=>{
    link.addEventListener("click",(event)=>{
      event.preventDefault();
      
     const page = link.dataset.page;

     navLinks.forEach((navLink)=>{
      navLink.classList.remove("active")
     })

     link.classList.add("active")
     
     if(page==="dashboard"){
      dashboardPage?.removeAttribute("hidden");
      transactionsPage?.setAttribute("hidden","");
     }

     if(page==="transactions"){
      transactionsPage?.removeAttribute("hidden")
      dashboardPage?.setAttribute("hidden","");
     }
      
    })
  })
}