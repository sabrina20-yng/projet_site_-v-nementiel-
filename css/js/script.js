// MENU MOBILE

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){

  menuBtn.addEventListener("click", () => {

    if(navLinks.style.display === "flex"){

      navLinks.style.display = "none";

    }else{

      navLinks.style.display = "flex";
      navLinks.style.flexDirection = "column";
      navLinks.style.position = "absolute";
      navLinks.style.top = "80px";
      navLinks.style.right = "20px";
      navLinks.style.background = "#111";
      navLinks.style.padding = "20px";
      navLinks.style.borderRadius = "10px";
      navLinks.style.gap = "20px";

    }

  });

}

// COUNTER ANIMATION

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

  counter.innerText = "0";

  const updateCounter = () => {

    const target = +counter.getAttribute("data-target");

    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target){

      counter.innerText = `${Math.ceil(current + increment)}`;

      setTimeout(updateCounter, 20);

    }else{

      counter.innerText = target;

    }

  };

  updateCounter();

});

// SCROLL ANIMATION

window.addEventListener("scroll", () => {

  const cards = document.querySelectorAll(".service-card");

  cards.forEach(card => {

    const position = card.getBoundingClientRect().top;

    if(position < window.innerHeight - 100){

      card.style.opacity = "1";
      card.style.transform = "translateY(0)";

    }

  });

});