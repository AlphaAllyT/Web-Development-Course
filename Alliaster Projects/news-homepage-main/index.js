    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeBtn = document.getElementById('close-menu');
    const navBar = document.getElementById('mobile-nav');

    hamburgerBtn.addEventListener('click', () => {
      navBar.classList.add('open');
    });

    closeBtn.addEventListener('click', () => {
      navBar.classList.remove('open');
    });