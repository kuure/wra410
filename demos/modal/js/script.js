// the dialog element
const dialog = document.querySelector('dialog');

// has the modal been displayed?
let shown = false;

// stuff to do when the page scrolls
window.addEventListener('scroll', () => {
	// if the "shown" value is false, which is the default
	if (!shown) {
		// if the page has scrolled more than 20%
		if (getScrollPercent() > 20) {
			// show the dialog
			dialog.showModal();
			// set the "shown" flag to true
			shown = true;
		}
	}
});

// close the modal when the button is clicked
// and set the "shown" flag to true
dialog.querySelector('button').addEventListener('click', () => {
	dialog.close();
	shown = true;
});

// get the percentage that the page has scrolled
function getScrollPercent() {
	const scrollTop = window.scrollY;
	const docHeight = document.documentElement.scrollHeight;
	const windowHeight = window.innerHeight;
	return (scrollTop / (docHeight - windowHeight)) * 100;
}
