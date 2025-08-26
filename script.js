// Lấy phần tử menu và nút menu
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");

// Toggle menu khi click vào nút
menuButton.addEventListener("click", () => {
  if (menu.classList.contains("active")) {
    menu.classList.remove("active");
    menu.classList.add("deactive");
    menuButton.classList.remove("active");
  } else {
    menu.classList.add("active");
    menu.classList.remove("deactive");
    menuButton.classList.add("active");
  }
});

// Đóng menu khi click vào link và smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
    menu.classList.remove("active");
    menuButton.classList.remove("active");
  });
});

// Hiệu ứng cuộn cho background và navbar
const navbar = document.querySelector('#navbar');
const header = document.querySelector('#welcome-section');
const forest = document.querySelector('.forest');
const silhouette = document.querySelector('.silhouette');
let forestInitPos = -300;

window.onscroll = () => {
  let scrollPos = document.documentElement.scrollTop || document.body.scrollTop;

  // Hiệu ứng rừng + silhouette khi cuộn
  if (scrollPos <= window.innerHeight) {
    silhouette.style.bottom = `${parseInt(scrollPos / 6)}px`;
    forest.style.bottom = `${parseInt(forestInitPos + scrollPos / 6)}px`;
  }

  // Hiện/ẩn header
  if (scrollPos - 100 <= window.innerHeight)
    header.style.visibility = "visible";
  else
    header.style.visibility = "hidden";

  // Navbar đổi màu nền khi cuộn
  if (scrollPos + 100 >= window.innerHeight)
    navbar.classList.add("bg-active");
  else
    navbar.classList.remove("bg-active");
};

// Donate Section Interactions
document.addEventListener('DOMContentLoaded', function() {
  const scanBtn = document.getElementById('scan-btn');
  const notBtn = document.getElementById('not-btn');
  const leftDoor = document.getElementById('left-door');
  const rightDoor = document.getElementById('right-door');
  const character = document.getElementById('character');
  
  let doorsOpened = false;
  
  // Add initial animation when page loads
  setTimeout(() => {
    character.classList.add('animate');
    setTimeout(() => {
      character.classList.remove('animate');
    }, 600);
  }, 1000);
  
  scanBtn.addEventListener('click', function() {
    if (!doorsOpened) {
      // Open doors
      leftDoor.classList.add('open');
      rightDoor.classList.add('open');
      
      // Change character with happy animation
      character.classList.add('happy');
      setTimeout(() => {
        character.src = './asset/smile-Photoroom.png';
        character.classList.remove('happy');
      }, 400);
      
      scanBtn.textContent = 'Close';
      doorsOpened = true;
    } else {
      // Close doors
      leftDoor.classList.remove('open');
      rightDoor.classList.remove('open');
      
      // Change character with sad animation
      character.classList.add('sad');
      setTimeout(() => {
        character.src = './asset/cry-Photoroom.png';
        character.classList.remove('sad');
      }, 250);
      
      scanBtn.textContent = 'Scan';
      doorsOpened = false;
    }
  });
  
  notBtn.addEventListener('click', function() {
    // Add bounce animation when "Not" is clicked
    character.classList.add('animate');
    setTimeout(() => {
      character.classList.remove('animate');
    }, 600);
    
    notBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      notBtn.style.transform = 'scale(1)';
    }, 150);
  });
  
  // Add hover effect for character
  character.addEventListener('mouseenter', function() {
    if (!character.classList.contains('happy') && !character.classList.contains('sad')) {
      character.style.transform = 'scale(1.1)';
      character.style.filter = 'brightness(1.1) saturate(1.2)';
    }
  });
  
  character.addEventListener('mouseleave', function() {
    if (!character.classList.contains('happy') && !character.classList.contains('sad')) {
      character.style.transform = 'scale(1)';
      character.style.filter = 'brightness(1) saturate(1)';
    }
  });
});
