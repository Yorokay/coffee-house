let burgerButton = document.querySelector('.burger-menu');
let burgerPopup = document.querySelector('.burger-popup');
let burgerList = burgerPopup.querySelector('.burger-popup__list');
let burgerStick1 = burgerButton.firstElementChild;
let burgerStick2 = burgerButton.lastElementChild;

if (window.innerWidth > 768) {
	burgerStick1.classList.remove('active');
	burgerStick2.classList.remove('active');
	burgerPopup.classList.remove('active');
}

function openBurger() {
	burgerStick1.classList.toggle('active');
	burgerStick2.classList.toggle('active');
	burgerPopup.classList.toggle('active');
};

//Если разрешение окна больше 768px, то закрываем burger-popup
function closeBurgerIfNotTablet() {
	if (window.innerWidth > 768) {
		burgerStick1.classList.remove('active');
		burgerStick2.classList.remove('active');
		burgerPopup.classList.remove('active');
	}
};

burgerButton.addEventListener('click', openBurger);
burgerList.addEventListener('click', (event) => {
	if (!event.target) return;
	if (event.target.tagName === 'A') {
		burgerStick1.classList.remove('active');
		burgerStick2.classList.remove('active');
		burgerPopup.classList.remove('active');
	}
});
window.addEventListener('resize', closeBurgerIfNotTablet)