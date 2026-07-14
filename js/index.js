console.clear();

const form = document.querySelector('[data-js="form"]');
const tosError = document.querySelector('[data-js="tos-error"]');
const tosCheckbox = document.querySelector('[data-js="tos"]');

function hideTosError() {
    tosError.setAttribute("hidden", "");
}

function showTosError() {
    tosError.removeAttribute("hidden");
}
tosCheckbox.addEventListener("input", (event) => {
    if (tosCheckbox.checked) {
        tosError.style.display = "none";
    } else {
        tosError.style.display = "block";
    }
});
form.addEventListener("submit", (event) => {
    event.preventDefault();

    // --v-- write your code here --v--
    if (tosCheckbox.checked == false) {
        return;
    } else {
        alert("Form submitted");
    }
    // --^-- write your code here --^--

    // eslint-disable-next-line no-alert
});
