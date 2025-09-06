let sliderLeftArrow = document.querySelector('.slider__arrow_left');
let sliderRightArrow = document.querySelector('.slider__arrow_right');
let sliderCards = document.querySelector('.slider__content-container');
let controls = document.querySelectorAll('.slider__control>div');
let cards = document.querySelectorAll('.slider__card-container');
let sliderCardsWrapper = document.querySelector('.slider__all-cards-wrapper');
// function rightSlide() {
// 	sliderCards.style.transform = 'translateX(-480px)';
// };

// sliderRightArrow.addEventListener('click', rightSlide);
let counter = 0;

function animation() {
	controls[counter].classList.remove('active-reverse');
	controls[counter].classList.remove('active-reverse-half');
	controls[counter].classList.add('active');
	controls[counter].addEventListener('animationend', endAnimation);

	sliderCardsWrapper.addEventListener('touchstart', () => {
		controls[counter].style.animationPlayState = 'paused';
	});
	sliderCardsWrapper.addEventListener('touchend', () => {
		controls[counter].style.animationPlayState = 'running';
	});
};

function endAnimation() {
	// let activeProgressBar = document.querySelector('.slider__control .active');
	controls[counter].removeEventListener('animationend', endAnimation);
	controls[counter].classList.remove('active');
	controls[counter].classList.add('active-reverse');
	counter++;
	if (counter === 3) {
		counter = 0;
	}

	if (counter === 0) {
		sliderCards.classList.remove('toFirstCoffeeReverse');
		sliderCards.classList.remove('toSecondCoffeeReverse');
		sliderCards.classList.remove('toThirdCoffeeReverse');
		sliderCards.classList.remove('toThirdCoffee');
		sliderCards.classList.add('toFirstCoffee');
	} else if (counter === 1) {
		sliderCards.classList.remove('toFirstCoffeeReverse');
		sliderCards.classList.remove('toSecondCoffeeReverse');
		sliderCards.classList.remove('toThirdCoffeeReverse');
		sliderCards.classList.remove('toFirstCoffee');
		sliderCards.classList.add('toSecondCoffee');
	} else if (counter === 2) {
		sliderCards.classList.remove('toFirstCoffeeReverse');
		sliderCards.classList.remove('toSecondCoffeeReverse');
		sliderCards.classList.remove('toThirdCoffeeReverse');
		sliderCards.classList.remove('toSecondCoffee');
		sliderCards.classList.add('toThirdCoffee');
	}

	setTimeout(() => {
		animation();
	}, 1500);
	// animation();
};

animation();

//tests============================================================================

sliderRightArrow.addEventListener('click', clickRightArrow);
function clickRightArrow() {
	controls[counter].removeEventListener('animationend', endAnimation);
	controls[counter].classList.remove('active');
	controls[counter].classList.add('active-reverse-half');
	counter++;
	if (counter === 3) {
		counter = 0;
	}
	if (counter === 0) {
		sliderCards.classList.remove('toFirstCoffeeReverse');
		sliderCards.classList.remove('toSecondCoffeeReverse');
		sliderCards.classList.remove('toThirdCoffeeReverse');
		sliderCards.classList.remove('toThirdCoffee');
		sliderCards.classList.add('toFirstCoffee');
	} else if (counter === 1) {
		sliderCards.classList.remove('toFirstCoffeeReverse');
		sliderCards.classList.remove('toSecondCoffeeReverse');
		sliderCards.classList.remove('toThirdCoffeeReverse');
		sliderCards.classList.remove('toFirstCoffee');
		sliderCards.classList.add('toSecondCoffee');
	} else if (counter === 2) {
		sliderCards.classList.remove('toFirstCoffeeReverse');
		sliderCards.classList.remove('toSecondCoffeeReverse');
		sliderCards.classList.remove('toThirdCoffeeReverse');
		sliderCards.classList.remove('toSecondCoffee');
		sliderCards.classList.add('toThirdCoffee');
	}

	setTimeout(() => {
		animation();
	}, 1500);
};

sliderLeftArrow.addEventListener('click', clickLeftArrow)
function clickLeftArrow() {
	controls[counter].removeEventListener('animationend', endAnimation);
	controls[counter].classList.remove('active');
	controls[counter].classList.add('active-reverse-half');
	counter--;
	if (counter === -1) {
		counter = 2;
	}
	console.log(counter)
	if (counter === 2) {
		sliderCards.classList.remove('toFirstCoffee');
		sliderCards.classList.remove('toSecondCoffee');
		sliderCards.classList.remove('toThirdCoffee');
		sliderCards.classList.remove('toSecondCoffeeReverse');
		sliderCards.classList.add('toFirstCoffeeReverse');
	} else if (counter === 1) {
		sliderCards.classList.remove('toFirstCoffee');
		sliderCards.classList.remove('toSecondCoffee');
		sliderCards.classList.remove('toThirdCoffee');
		sliderCards.classList.remove('toFirstCoffeeReverse');
		sliderCards.classList.add('toThirdCoffeeReverse');
	} else if (counter === 0) {
		sliderCards.classList.remove('toFirstCoffee');
		sliderCards.classList.remove('toSecondCoffee');
		sliderCards.classList.remove('toThirdCoffee');
		sliderCards.classList.remove('toThirdCoffeeReverse');
		sliderCards.classList.add('toSecondCoffeeReverse');
	}

	setTimeout(() => {
		animation();
	}, 1500);
};



// function swipeToLeft(event) {

// }

// function swipeToRight(event) {

// }


let touchStartX;
let touchEndX;
// let moveX;

// function swipeTheSlide() {
//   function getSwipeCoordinates() {

// 	};
// };

function touchStartCoordinates(event) {
	touchStartX = event.touches[0].clientX;
}

function touchMoveCoordinates(event) {
	if (!touchStartX) return;
	touchEndX = event.touches[0].clientX;
	sliderCards.style.transform = `translateX(${touchEndX})`;
}

function swipeTheSlide(event) {
	if (touchStartX - touchEndX > 50) {
		clickRightArrow();
	}
	if (touchStartX - touchEndX < -50) {
		clickLeftArrow();
	}
}



sliderCardsWrapper.addEventListener('touchstart', touchStartCoordinates);
sliderCardsWrapper.addEventListener('touchmove', touchMoveCoordinates);
sliderCardsWrapper.addEventListener('touchend', swipeTheSlide);