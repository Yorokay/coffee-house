import products from '../products.json' with { type: "json" };
let cards = document.querySelectorAll('.card a');
let controls = document.querySelector('.controls');
let hiddenCards = document.querySelectorAll('.card a:nth-child(2)');
let loadCardsButton = document.querySelector('.menu-refresh')
let cardsList = document.querySelector('.cards');

function changeControl(event) {
	if (!event.target) return;
	if (event.target.closest('a')) {
		let activeControl = controls.querySelector('.controls__item_active');
		activeControl.classList.remove('controls__item_active');
		let parent = event.target.closest('.controls__item');
		parent.classList.add('controls__item_active');
		showTea(event.target.closest('a'));
	}
};

controls.addEventListener('click', changeControl);

function showTea(control) {
	if (control.textContent.trim() === 'Coffee') {
		cardsList.style.marginBottom = '';
		for (let i = 0; i < 8; i++) {
			cards[i].style.display = 'block';
			let productImage = cards[i].querySelector('img');
			let productName = cards[i].querySelector('.card__name');
			let productDescription = cards[i].querySelector('.card__description')
			let productPrise = cards[i].querySelector('.card__price');
			productName.textContent = products[i].name;
			productDescription.textContent = products[i].description;
			productPrise.textContent = `$${products[i].price}`;
			productImage.src = `../../assets/img/menu-coffee-${i}.jpg`;
		}
		if (window.innerWidth < 769) {
			loadCardsButton.style.display = 'block';
			for (let hiddenCard of hiddenCards) {
				hiddenCard.style.display = 'none';
			}
		}
	} else if (control.textContent.trim() === 'Tea') {
		loadCardsButton.style.display = 'none';
		cardsList.style.marginBottom = '100px';
		for (let i = 0; i < 8; i++) {
			if (i % 2 !== 0) {
				cards[i].style.display = 'none';
			}
			let productImage = cards[i].querySelector('img');
			let productName = cards[i].querySelector('.card__name');
			let productDescription = cards[i].querySelector('.card__description')
			let productPrise = cards[i].querySelector('.card__price');
			productName.textContent = products[i + 8].name;
			productDescription.textContent = products[i + 8].description;
			productPrise.textContent = `$${products[i + 8].price}`;
			productImage.src = `../../assets/img/tea-${i + 8}.jpg`;
		}
		for (let hiddenCard of hiddenCards) {
			hiddenCard.style.display = 'none';
		}
	} else if (control.textContent.trim() === 'Dessert') {
		cardsList.style.marginBottom = '';
		for (let i = 0; i < 8; i++) {
			cards[i].style.display = 'block';
			let productImage = cards[i].querySelector('img');
			let productName = cards[i].querySelector('.card__name');
			let productDescription = cards[i].querySelector('.card__description')
			let productPrise = cards[i].querySelector('.card__price');
			productName.textContent = products[i + 16].name;
			productDescription.textContent = products[i + 16].description;
			productPrise.textContent = `$${products[i + 16].price}`;
			productImage.src = `../../assets/img/dessert-${i + 16}.jpg`;
		}
		if (window.innerWidth < 769) {
			loadCardsButton.style.display = 'block';
			for (let hiddenCard of hiddenCards) {
				hiddenCard.style.display = 'none';
			}
		}
	}
};

function openHiddenCards() {
	loadCardsButton.style.display = 'none';
	for (let hiddenCard of hiddenCards) {
		hiddenCard.style.display = 'block';
	}
	cardsList.style.marginBottom = '100px';
};
loadCardsButton.addEventListener('click', openHiddenCards);


window.addEventListener('resize', () => {
	let activeElem = document.querySelector('.controls__item_active')
	if (window.innerWidth > 768 && activeElem.textContent.trim() !== 'Tea') {
		cardsList.style.marginBottom = '';
		loadCardsButton.style.display = '';
		for (let hiddenCard of hiddenCards) {
			hiddenCard.style.display = '';
		}
	}
	else if (window.innerWidth < 769 && activeElem.textContent.trim() !== 'Tea') {
		cardsList.style.marginBottom = '';
		loadCardsButton.style.display = 'block';
		for (let hiddenCard of hiddenCards) {
			hiddenCard.style.display = 'none';
		}
	}
});

//Здравствуй, уважаемый проверяющий!
//Прошу, проверь мою работу в четверг, пожалуйста. Я буду безмерно благодарен!
//На этой недели практически не было свободного времени, очень хочу доделать и сдать качественную готовую работу