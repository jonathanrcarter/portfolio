document.getElementById(`year`).textContent = new Date().getFullYear();

const filters = document.querySelectorAll(`.filter`);
const cards = document.querySelectorAll(`.project-card`);

filters.forEach((button) => {
	button.addEventListener(`click`, () => {
		filters.forEach((item) => item.classList.remove(`active`));
		button.classList.add(`active`);

		const selected = button.dataset.filter;
		cards.forEach((card) => {
			const categories = card.dataset.category || ``;
			card.style.display = selected === `all` || categories.includes(selected) ? `` : `none`;
		});
	});
});
