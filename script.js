// Copy the email address, and say whether it worked on the button itself.
const button = document.getElementById("copyEmail");

if (button) {
  const label = button.querySelector("span");
  const original = label.textContent;
  let timer;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.email);
      label.textContent = "Email address copied";
    } catch {
      label.textContent = "Couldn’t copy. Select the address above";
    }
    clearTimeout(timer);
    timer = setTimeout(() => (label.textContent = original), 2500);
  });
}
