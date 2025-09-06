import products from '../products.json' with { type: "json" };

let cardsList = document.querySelector('.cards');
let cardPopup = document.querySelector('.cards-popup');
let cardPopupWrapper = cardPopup.querySelector('.cards-popup__wrapper');
let popupCloseButton = cardPopup.querySelector('.cards-popup__close-button');
let popupContent = cardPopup.querySelector('.cards-popup__content');

function showPopup(event) {
	if (!event.target) return;
	if (event.target.closest('a')) {
		let activeCategory = document.querySelector('.controls__item_active a');
		let currentCard = event.target.closest('a');
		let popupImage = cardPopup.querySelector('.cards-popup__photo-wrapper img');
		let popupName = cardPopup.querySelector('.cards-popup__name');
		let popupDescription = cardPopup.querySelector('.cards-popup__description');
		let popupPrice = cardPopup.querySelector('.cards-popup__total-price');
		let firstSizeItem = cardPopup.querySelector('.cards-popup__size-item').firstElementChild;

		firstSizeItem.classList.add('active');
		popupImage.src = currentCard.querySelector('.card__photo-wrapper img').src;
		popupName.textContent = currentCard.querySelector('.card__name').textContent;
		popupDescription.textContent = currentCard.querySelector('.card__description').textContent;
		popupPrice.textContent = currentCard.querySelector('.card__price').textContent;

		let popupChooseItems = cardPopup.querySelectorAll('.cards-popup__choose-item a');
		for (let i = 0; i < products.length; i++) {
			if (popupName.textContent === products[i].name) {
				for (let chooseItem of popupChooseItems) {
					let popupSize = chooseItem.querySelector('.cards-popup__size-text');
					let popupAdditive = chooseItem.querySelector('.cards-popup__additive-text');
					let popupSymbol = chooseItem.querySelector('.cards-popup__symbol');
					if (popupSize) {
						popupSize.textContent = products[i].sizes[popupSymbol.textContent.toLowerCase()].size;
					} else {
						popupAdditive.textContent = products[i].additives[Number(popupSymbol.textContent) - 1].name;
					}
				}
			}
		}

		document.body.style.overflow = 'hidden';
		cardPopup.classList.add('cards-popup_active');
		setTimeout(() => {
			document.addEventListener('click', closeIfClickOutside);
		}, 0);
	}
}

function countingPrice(event) {
	if (!event.target) return;
	let targetA = event.target.closest('a');
	if (targetA) {
		let popupName = popupContent.querySelector('.cards-popup__name');
		let currentProduct;
		let popupPrice = cardPopup.querySelector('.cards-popup__total-price');
		for (let i = 0; i < products.length; i++) {
			if (popupName.textContent === products[i].name) {
				currentProduct = products[i];
			}
		}

		if (targetA.closest('.cards-popup__size-item')) {
			let currentActiveSize = popupContent.querySelector('.cards-popup__size-item .active');
			currentActiveSize.classList.remove('active');
			targetA.classList.add('active');
		}
		else if (targetA.closest('.cards-popup__additive-item')) {
			targetA.classList.toggle('active');
		}
		let chosenSize = popupContent.querySelector('.cards-popup__size-item .active');
		let chosenSizeSymbol = chosenSize.querySelector('.cards-popup__symbol').textContent.toLowerCase();
		let allChosenAdditives = popupContent.querySelectorAll('.cards-popup__additive-item .active');
		let sizePrice = Number(currentProduct.sizes[chosenSizeSymbol]['add-price']);
		let allAdditivesPrice = 0;
		if (allChosenAdditives) {
			for (let chosenAdditive of allChosenAdditives) {
				let chosenAdditiveSymbol = chosenAdditive.querySelector('.cards-popup__symbol').textContent;
				allAdditivesPrice += Number(currentProduct.additives[Number(chosenAdditiveSymbol) - 1]['add-price']);
			}
		}
		let totalPrice = Number(currentProduct.price) + sizePrice + allAdditivesPrice;
		popupPrice.textContent = `$${totalPrice.toFixed(2)}`;
	}
};

function closePopup(event) {
	let allChosenAdditives = popupContent.querySelectorAll('.cards-popup__additive-item .active');
	let chosenSize = popupContent.querySelector('.cards-popup__size-item .active');

	chosenSize.classList.remove('active');
	for (let chosenAdditive of allChosenAdditives) {
		chosenAdditive.classList.remove('active');
	}
	cardPopup.classList.remove('cards-popup_active');
	document.body.style.overflow = '';
	document.removeEventListener('click', closeIfClickOutside);
};

function closeIfClickOutside(event) {
	let popupCoordinates = cardPopupWrapper.getBoundingClientRect();
	let popupTop = popupCoordinates.top;
	let popupLeft = popupCoordinates.left;
	let popupBottom = popupCoordinates.bottom;
	let popRight = popupCoordinates.right;
	let clickX = event.clientX;
	let clickY = event.clientY;
	if ((clickX < popupLeft || clickX > popRight || clickY < popupTop || clickY > popupBottom) &&
		cardPopup.classList.contains('cards-popup_active')) {
		closePopup();
	}
}

cardsList.addEventListener('click', showPopup);

popupContent.addEventListener('click', countingPrice);

popupCloseButton.addEventListener('click', closePopup);