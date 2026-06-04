const openButtons = document.querySelectorAll(".openForm");
const loginForm = document.getElementById("loginForm");
const closeButton = document.getElementById("closeForm");

// OPEN FORM
openButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        loginForm.classList.remove("hidden");
    });
});

// CLOSE FORM
closeButton.addEventListener("click", () => {
    loginForm.classList.add("hidden");
});
const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            navbar.classList.remove("bg-transparent");
            navbar.classList.add("bg-yellow-950", "shadow-lg");
        } 
        
        else {
            navbar.classList.remove("bg-yellow-950", "shadow-lg");
            navbar.classList.add("bg-transparent");
        }

    });

    
  const hotBtn = document.getElementById("btn-hot");
  const coldBtn = document.getElementById("btn-cold");
  const dessertBtn = document.getElementById("btn-dessert");

  const hotBlock = document.getElementById("first-card-block");
  const coldBlock = document.getElementById("second-card-block");
  const dessertBlock = document.getElementById("third-card-block");

  function hideAll() {
    hotBlock.style.display = "none";
    coldBlock.style.display = "none";
    dessertBlock.style.display = "none";
  }

  hotBtn.addEventListener("click", () => {
    setTimeout(() => {
      hideAll();
      hotBlock.style.display = "block";
      hotBlock.scrollIntoView({ behavior: "smooth" });
    }, 400);
  });

  coldBtn.addEventListener("click", () => {
    setTimeout(() => {
      hideAll();
      coldBlock.style.display = "block";
      coldBlock.scrollIntoView({ behavior: "smooth" });
    }, 400);
  });

  dessertBtn.addEventListener("click", () => {
    setTimeout(() => {
      hideAll();
      dessertBlock.style.display = "block";
      dessertBlock.scrollIntoView({ behavior: "smooth" });
    }, 400);
  });

const slider = document.getElementById("feedback-slider");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");

    let currentSlide = 0;

    const totalSlides = slider.children.length;

    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
        currentSlide++;

        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }

        updateSlider();
    });

    prevBtn.addEventListener("click", () => {
        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = totalSlides - 1;
        }

        updateSlider();
    });


   
    

    