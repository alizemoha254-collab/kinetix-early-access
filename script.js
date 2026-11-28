const form = document.getElementById("waitlist-form");
const submitBtn = document.getElementById("submit-btn");
const btnLabel = submitBtn.querySelector("span:first-child");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  btnLabel.textContent = "SECURING YOUR SPOT...";
  formMessage.textContent = "";
  formMessage.className = "form-message";

  const formData = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    const result = await response.json();

    if (response.ok && result.success) {
      formMessage.textContent =
        "You're on the KINETIX roster. Watch your inbox for your beta invite.";
      formMessage.classList.add("success");
      btnLabel.textContent = "SPOT RESERVED";
      form.reset();
    } else {
      throw new Error(result.message || "Submission failed.");
    }
  } catch (error) {
    formMessage.textContent =
      "Could not send right now. Verify your Web3Forms key or try again.";
    formMessage.classList.add("error");
    submitBtn.disabled = false;
    btnLabel.textContent = "JOIN EARLY ACCESS";
  }
});