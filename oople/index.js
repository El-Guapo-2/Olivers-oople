// Show popup on page load unless previously acknowledged

//document.addEventListener('DOMContentLoaded', () => {
  /*
const popupOverlay = document.getElementById('ip-popup-overlay');
const closeBtn = document.getElementById('popup-close-btn');
const popupAccepted = localStorage.getItem('ipPopupAccepted');

if (!popupAccepted) {
  popupOverlay.classList.add('active');
}

closeBtn.addEventListener('click', () => {
  popupOverlay.classList.remove('active');
  localStorage.setItem('ipPopupAccepted', 'true');
  
});
*/
const popupAccepted = localStorage.getItem('ipPopupAccepted')
if (!popupAccepted){
  alert("This website may or may not collect information about you for analytical and security purposes.")
  localStorage.setItem('ipPopupAccepted', 'true')
}
//});
