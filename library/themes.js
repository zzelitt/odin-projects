const themeSwitch = document.querySelector(".theme-switch")

const enableLightmode = () => {
  document.body.classList.add('dark-mode')
}

const disableLightmode = () => {
  document.body.classList.remove('dark-mode')
}

themeSwitch.addEventListener("click", () => {
  if (document.body.className === 'dark-mode' || document.body.className === 'expand light-mode') {
    disableLightmode();
  }
  else {
    enableLightmode();
  }
})
