/*======================= toggler style switcher =====================*/

const styleSwitcherToggle = document.querySelector(".style-switcher-toggler");

styleSwitcherToggle.addEventListener("click", () => {
    document.querySelector(".style-switcher").classList.toggle("open");
});
//hide style switcher on scroll
window.addEventListener("scroll",() => {
    if(document.querySelector(".style-switcher").classList.contains("open"))
    {
        document.querySelector(".style-switcher").classList.remove("open");
    }
})
/*======================= theme colors =====================*/
const alternateStyles = document.querySelectorAll(".alternate-style");
function setActiveStyle(color)
{
    console.log("Clicked color:",color);2
    alternateStyles.forEach((style) => {
      if(color === style.getAttribute("title"))
      {
        style.removeAttribute("disabled");
      }
      else
      {
         style.setAttribute("disabled","true");
      }
    });
}
/*======================= theme light and dark mode =====================*/
const dayNight = document.querySelector(".day-night");

dayNight.addEventListener("click", () => {
  // Toggle dark class on body
  document.body.classList.toggle("dark");

  // Toggle icon
  dayNight.querySelector("i").classList.toggle("fa-sun");
  dayNight.querySelector("i").classList.toggle("fa-moon");
});

// Set correct icon on page load
window.addEventListener("load", () => {
  if (document.body.classList.contains("dark")) {
    dayNight.querySelector("i").classList.add("fa-sun");
  } else {
    dayNight.querySelector("i").classList.add("fa-moon");
  }
});

/*===================Aside section========================= */
const navToggler = document.querySelector(".nav-toggler");
  const aside = document.querySelector(".aside");

  navToggler.addEventListener("click", () => {
    aside.classList.toggle("open");
  });
  document.querySelectorAll(".aside .nav a").forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 1199) {
        aside.classList.remove("open");
      }
    });
  });

/*==========================typed animation================================= */
  var typed = new Typed(".typing", {
    strings: [
      "Web Designer",
      "AI Enthusiast",
      "Prompt Engineer",
      "Gen AI Learner",
      "PowerBI Explorer"
    ],
    typeSpeed: 90,
    backSpeed: 30,
    loop: true
  });
  

