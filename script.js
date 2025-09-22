const body=document.querySelector("body"),
      nav=document.querySelector("nav"),
      modeToggle=document.querySelector(".dark-light"),
      searchToggle=document.querySelector(".searchToggle"),
      slidebarOpen=document.querySelector(".slidebarOpen"),
      SliderClose=document.querySelector(".SliderClose");
      sign_up=document.querySelector(".sign-up");

let getMode=localStorage.getItem("mode");
    if(getMode && getMode==="dark-mode"){
        body.classList.toggle("dark");
    }


// js toggle dark and light
      modeToggle.addEventListener("click",()=>{
        modeToggle.classList.toggle("active");
        body.classList.toggle("dark");
        if(!body.classList.contains("dark")){
            localStorage.setItem("mode","light-mode");
        }
        else{
            localStorage.setItem("mode","dark-mode");
        }
      });

// js toggle search box
searchToggle.addEventListener("click",()=>{
    searchToggle.classList.toggle("active");
      });
      // js toggle Slider
      slidebarOpen.addEventListener("click",()=>{
        nav.classList.add("active");
      });
      
      body.addEventListener("click",e =>{
        let clickElm=e.target;
        if(!clickElm.classList.contains("slidebarOpen") && !clickElm.classList.contains("menu")){
          nav.classList.remove("active");
        }
      });
      // signup bu8uton page-------------------
      sign_up.addEventListener("click",()=>{
        sign_up.classList.add("active");
      });
    