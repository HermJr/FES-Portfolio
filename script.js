  let isModalOpen = false;
  let contrastToggle = false;
  
  toggleContrast() {
    contrastToogle = !contrastToggle;
    if (contrastToggle) {
      document.body.classList += " dark-theme"
    }
    else {
      document.body.classList.remove("dark-theme")
    }
  }
  
  function contact(event) {
    event.preventDefault();
    const loading = document.querySelector('.modal__overlay--loading');
    const success = document.querySelector('.modal__overlay--success');
    loading.classList += " modal__overlay--visible";
    emailjs
    .sendForm(  
      'service_lg2gwsk',
      'template_chwtva9',
      event.target,
      'obN0_W8f95LOndzH3',
    ).then(() => {
      loading.classList.remove("modal__overlay--visible");
      success.classList += " modal__overlay--visible";
    }) .catch(() => {
       loading.classList.removal("modal__overlay--visible");
       alert(
        "The email service is temporarily unavailable. Please contact me directly on email@Hmoothery@gmail.com"
       );
    })
  }

let isModalOpen = false;
function toggleModal() {
  if (isModalOpen) {
    isModalOpen = false;
    return document.body.classList += " modal--open";
  }
  isModalOpen = true;
  document.body.classList += " modal--open";
}
