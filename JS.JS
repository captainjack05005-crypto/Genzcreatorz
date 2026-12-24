
/* =========================================
   GENZ CREATORS - CONTACT FORM
   EmailJS Integration
========================================= */

// 1. EMAILJS CONFIGURATION
const PUBLIC_KEY = "GxVcGa9M4sE7IiLqa";
const SERVICE_ID = "service_5krcd78";
const TEMPLATE_ID = "template_50p273q";

// 2. INITIALIZE EMAILJS
emailjs.init({
    publicKey: PUBLIC_KEY
});

// 3. SELECT FORM ELEMENTS
const contactForm = document.getElementById("contactForm");

const submitButton = contactForm.querySelector(
    'button[type="submit"]'
);

// 4. CREATE STATUS MESSAGE
const statusMessage = document.createElement("p");

statusMessage.id = "formStatus";
statusMessage.setAttribute("role", "status");
statusMessage.setAttribute("aria-live", "polite");

submitButton.insertAdjacentElement("afterend", statusMessage);

// 5. FORM SUBMISSION
contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Get customer details
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    // Validate fields
    if (!name || !email || !service || !message) {
        showStatus("Please fill in all fields.", "error");
        return;
    }

    if (message.length < 10) {
        showStatus("Please enter at least 10 characters in project details.", "error");
        return;
    }

    // EmailJS template variables
    const templateParams = {
        from_name: name,
        from_email: email,
        service: service,
        message: message
    };

    // Loading state
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    showStatus("Sending your enquiry...", "loading");

    try {

        // Send enquiry email
        const response = await emailjs.send(
            SERVICE_ID,
            TEMPLATE_ID,
            templateParams
        );

        console.log("Email sent:", response);

        showStatus(
            "✓ Your enquiry has been sent successfully! We will contact you soon.",
            "success"
        );

        // Clear form
        contactForm.reset();

    } catch (error) {

        console.error("EmailJS Error:", error);

        showStatus(
            "✕ Failed to send enquiry. Please try again.",
            "error"
        );

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Send Enquiry ↗";

    }

});

// 6. STATUS MESSAGE FUNCTION
function showStatus(message, type) {

    statusMessage.textContent = message;
    statusMessage.className = "form-status " + type;

}
