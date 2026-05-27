(function() {
  const cacheReloadKey = 'portfolioFullReloadDone';

  window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
      window.location.reload();
    }
  });

  if (!sessionStorage.getItem(cacheReloadKey)) {
    sessionStorage.setItem(cacheReloadKey, 'true');
    window.location.reload();
  }
})();

const hoverImages = {
  'top-left': 'images/profile_images/leftTop_facing.jpg',
  'top-right': 'images/profile_images/rightTop_faceing.jpg',
  'bottom-left': 'images/profile_images/leftBottom_facing.jpg',
  'bottom-right': 'images/profile_images/rightBottom_facing.jpg'
};
const defaultImg = 'images/profile_images/profile.jpg';
const leftFacingImg = 'images/profile_images/left_facing.jpg';
const rightFacingImg = 'images/profile_images/right_facing.jpg';

const profileImg = document.querySelector('.profile-photo img');
const whatsappBubble = document.querySelector('.whatsapp-bubble');
const buttons = document.querySelectorAll('.corner-btn');
const contactBox = document.getElementById('contactBox');
const profileContainer = document.querySelector('.profile-container');
const educationBox = document.getElementById('educationBox');
const experienceBox = document.getElementById('experienceBox');
const projectsBox = document.getElementById('projectsBox');

const messageData = {
  'top-left': 'Here are my contact details. Feel free to reach out for collaboration or opportunities.',
  'top-right': 'Here are some of my projects. For more, please visit my GitHub profile in the Contacts section.',
  'bottom-left': 'Here is an overview of my educational background and qualifications.',
  'bottom-right': 'Here is a summary of my professional work experience.'
};

let hoverTimeout = null;

function setProfilePhoto(imgSrc) {
  profileImg.src = imgSrc;
}

// Handle hover image changes
buttons.forEach(button => {
  button.addEventListener('mouseenter', () => {
    let key = null;
    if (button.classList.contains('top-left')) key = 'top-left';
    else if (button.classList.contains('top-right')) key = 'top-right';
    else if (button.classList.contains('bottom-left')) key = 'bottom-left';
    else if (button.classList.contains('bottom-right')) key = 'bottom-right';

    if (key && hoverImages[key]) {
      setProfilePhoto(hoverImages[key]);
    }
  });

  button.addEventListener('mouseleave', () => {
    hoverTimeout = setTimeout(() => {
      setProfilePhoto(defaultImg);
    }, 300);
  });

  button.addEventListener('mouseenter', () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      hoverTimeout = null;
    }
  });
});

// Handle button clicks to show relevant box and update message
buttons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.stopPropagation();

    let key = null;
    if (button.classList.contains('top-left')) key = 'top-left';
    else if (button.classList.contains('top-right')) key = 'top-right';
    else if (button.classList.contains('bottom-left')) key = 'bottom-left';
    else if (button.classList.contains('bottom-right')) key = 'bottom-right';

    // Hide all boxes first
    contactBox.style.display = 'none';
    educationBox.style.display = 'none';
    experienceBox.style.display = 'none';
    projectsBox.style.display = 'none';

    if (key === 'top-left') {
      contactBox.style.display = 'flex';
      whatsappBubble.textContent = messageData[key];
      profileContainer.style.display = '';
    } else if (key === 'bottom-left') {
      educationBox.style.display = 'flex';
      whatsappBubble.textContent = messageData[key];
      profileContainer.style.display = '';
    } else if (key === 'bottom-right') {
      experienceBox.style.display = 'flex';
      whatsappBubble.textContent = messageData[key];
      profileContainer.style.display = '';
    } else if (key === 'top-right') {
      projectsBox.style.display = 'flex';
      whatsappBubble.textContent = messageData[key];
      profileContainer.style.display = '';
    } else if (key && messageData[key]) {
      whatsappBubble.textContent = messageData[key];
      profileContainer.style.display = '';
    }

    if (button.classList.contains('top-left') || button.classList.contains('bottom-left')) {
        setProfilePhoto(leftFacingImg);
    } else if (button.classList.contains('top-right') || button.classList.contains('bottom-right')) {
        setProfilePhoto(rightFacingImg);
    }
  });
});

// Prevent clicks inside boxes from closing them accidentally
[contactBox, educationBox, experienceBox, projectsBox].forEach(box => {
  box.addEventListener('click', e => e.stopPropagation());
});

// Clicking outside any box closes all boxes and resets message/photo
document.addEventListener('click', () => {
  contactBox.style.display = 'none';
  educationBox.style.display = 'none';
  experienceBox.style.display = 'none';
  projectsBox.style.display = 'none';
  whatsappBubble.textContent = "Hi, I'm Rishi";
  setProfilePhoto(defaultImg);
});
const darkModeToggle = document.getElementById('darkModeToggle');
darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    darkModeToggle.textContent = "☀️";
  } else {
    darkModeToggle.textContent = "🌙";
  }
});

