document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  
  if (contactForm) {
    const fields = [
      { id: "name", group: "groupName" },
      { id: "email", group: "groupEmail" },
      { id: "message", group: "groupMessage" }
    ];

    // Clear error class when user starts typing/editing
    fields.forEach(field => {
      const inputEl = document.getElementById(field.id);
      if (inputEl) {
        inputEl.addEventListener("input", () => {
          if (inputEl.value.trim()) {
            document.getElementById(field.group).classList.remove("has-error");
          }
        });
      }
    });

    contactForm.addEventListener("submit", function(e) {
      e.preventDefault();
      
      let name = document.getElementById("name").value;
      let email = document.getElementById("email").value;
      let message = document.getElementById("message").value;

      // Add visual error styling for empty fields
      let hasError = false;
      fields.forEach(field => {
        const inputEl = document.getElementById(field.id);
        if (!inputEl || !inputEl.value.trim()) {
          document.getElementById(field.group).classList.add("has-error");
          hasError = true;
        } else {
          document.getElementById(field.group).classList.remove("has-error");
        }
      });

      // Maintain original validation alert check
      if (!name || !email || !message) {
        alert("All fields are required!");
        return;
      }

      // Retrieve existing submissions or initialize empty array
      let submissions = JSON.parse(localStorage.getItem("contacts")) || [];
      
      // Save new submission
      submissions.push({ name: name, email: email, message: message });
      localStorage.setItem("contacts", JSON.stringify(submissions));

      alert("Form submitted successfully!");
      
      // Reset form input values and clear error classes
      contactForm.reset();
      fields.forEach(field => {
        document.getElementById(field.group).classList.remove("has-error");
      });
    });
  }
});
