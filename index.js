/**
 * -----------------------------------------
 *   Have focus outline only for keyboard users
 *  ----------------------------------------
 *
 * @format
 */

import { DotLottie } from "@lottiefiles/dotlottie-web";

const dotLottie = new DotLottie({
	autoplay: true,
	loop: true,
	canvas: document.querySelector("#dotlottie-canvas"),
	src: "<https://lottie.host/YOUR_ANIMATION_ID.lottie>", // replace with your .lottie or .json file URL
});

const handleFirstTab = (e) => {
	if (e.key === "Tab") {
		document.body.classList.add("user-is-tabbing");

		window.removeEventListener("keydown", handleFirstTab);
		window.addEventListener("mousedown", handleMouseDownOnce);
	}
};

const handleMouseDownOnce = () => {
	document.body.classList.remove("user-is-tabbing");

	window.removeEventListener("mousedown", handleMouseDownOnce);
	window.addEventListener("keydown", handleFirstTab);
};

window.addEventListener("keydown", handleFirstTab);

const backToTopButton = document.querySelector(".back-to-top");
let isBackToTopRendered = false;

let alterStyles = (isBackToTopRendered) => {
	backToTopButton.style.visibility = isBackToTopRendered
		? "visible"
		: "hidden";
	backToTopButton.style.opacity = isBackToTopRendered ? 1 : 0;
	backToTopButton.style.transform = isBackToTopRendered
		? "scale(1)"
		: "scale(0)";
};

window.addEventListener("scroll", () => {
	if (window.scrollY > 700) {
		isBackToTopRendered = true;
		alterStyles(isBackToTopRendered);
	} else {
		isBackToTopRendered = false;
		alterStyles(isBackToTopRendered);
	}
});
