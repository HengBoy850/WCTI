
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


   
    const loginForm = document.getElementById("loginForm");
    const closeForm = document.getElementById("closeForm");

    // select ALL triggers (desktop + mobile)
    const openFormButtons = document.querySelectorAll(".openForm");

    openFormButtons.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            loginForm.classList.remove("hidden");
        });
    });

    closeForm.addEventListener("click", function () {
        loginForm.classList.add("hidden");
    });

    // click outside to close
    loginForm.addEventListener("click", function (e) {
        if (e.target === loginForm) {
            loginForm.classList.add("hidden");
        }
    });




    // MODAL
    const orderForm = document.querySelector(".orderForm");
    const closeBtn = document.querySelector(".closeOrderForm");

    // OPEN BUTTONS
    const orderButtons = document.querySelectorAll(".openOrderForm");

    // SELECTED COFFEE
    const selectedCoffee = document.querySelector(".selectedCoffee");

    // OPEN MODAL
    orderButtons.forEach(button => {

        button.addEventListener("click", () => {

            const coffeeName = button.dataset.coffee;

            selectedCoffee.textContent = coffeeName;

            orderForm.classList.remove("hidden");
        });

    });

    // CLOSE
    closeBtn.addEventListener("click", () => {
        orderForm.classList.add("hidden");
    });

    // CLOSE OUTSIDE
    orderForm.addEventListener("click", (e) => {

        if (e.target === orderForm) {
            orderForm.classList.add("hidden");
        }

    });

    // COFFEE COUNT
    const plusCup = document.querySelector(".plusCup");
    const minusCup = document.querySelector(".minusCup");
    const coffeeCount = document.querySelector(".coffeeCount");

    let count = 1;

    plusCup.addEventListener("click", () => {
        count++;
        coffeeCount.textContent = count;
    });

    minusCup.addEventListener("click", () => {

        if (count > 1) {
            count--;
            coffeeCount.textContent = count;
        }

    });

    // CAN SIZE
    const sizeMinus = document.querySelector(".sizeMinus");
    const sizePlus = document.querySelector(".sizePlus");
    const canSize = document.querySelector(".canSize");

    const sizes = ["S", "M", "L", "XL"];

    let currentSize = 0;

    // PLUS SIZE
    sizePlus.addEventListener("click", () => {

        if (currentSize < sizes.length - 1) {
            currentSize++;
            canSize.textContent = sizes[currentSize];
        }

    });

    // MINUS SIZE
    sizeMinus.addEventListener("click", () => {

        if (currentSize > 0) {
            currentSize--;
            canSize.textContent = sizes[currentSize];
        }

    });

    
    // const getLocationBtn = document.getElementById("getLocation");
    // const locationInput = document.getElementById("locationInput");
    // const mapLink = document.getElementById("mapLink");

    // getLocationBtn.addEventListener("click", () => {

    //     if (navigator.geolocation) {

    //         navigator.geolocation.getCurrentPosition((position) => {

    //             const lat = position.coords.latitude;
    //             const lng = position.coords.longitude;

                
    //             const googleMapsURL = `https://www.google.com/maps?q=${lat},${lng}`;

                
    //             locationInput.value = googleMapsURL;

               
    //             mapLink.href = googleMapsURL;
    //             mapLink.classList.remove("hidden");

    //         }, () => {
    //             alert("Unable to get location.");
    //         });

    //     } else {
    //         alert("Geolocation is not supported by this browser.");
    //     }
    // });
document.addEventListener("DOMContentLoaded", () => {

    const getLocationBtn = document.getElementById("getLocation");
    const locationInput = document.getElementById("locationInput");
    const mapLink = document.getElementById("mapLink");

    getLocationBtn.addEventListener("click", () => {

        if (!navigator.geolocation) {
            alert("Geolocation is not supported.");
            return;
        }

        getLocationBtn.textContent = "Getting location...";

        navigator.geolocation.getCurrentPosition(
            (position) => {

                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                const coords = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;

                // Google Maps link (works on mobile + desktop)
                const googleMapsURL = `https://www.google.com/maps?q=${coords}`;

                // Better UX: show coordinates only
                locationInput.value = coords;

                // Show map link
                mapLink.href = googleMapsURL;
                mapLink.classList.remove("hidden");

                getLocationBtn.textContent = "Location OK ✔";

            },
            (error) => {

                getLocationBtn.textContent = "Get Location";

                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        alert("Please allow location permission.");
                        break;
                    case error.POSITION_UNAVAILABLE:
                        alert("Location not available.");
                        break;
                    case error.TIMEOUT:
                        alert("Location timeout.");
                        break;
                    default:
                        alert("Cannot get location.");
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    });

});
    

    