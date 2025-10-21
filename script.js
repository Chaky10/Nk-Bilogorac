// Hamburger aktivacija
    document.getElementById("menu-toggle").addEventListener("click", function () {
      document.getElementById("navbar").classList.toggle("active");
    });

    const dropdown = document.querySelector(".dropdown > a");
  dropdown.addEventListener("click", function (e) {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      this.parentElement.classList.toggle("open");
    }
  });

    window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    if (window.scrollY > 10) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });