const portfolioConfig = {
  email: "",
  phone: "",
  linkedin: ""
};

document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const header = document.querySelector(".site-header");
const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

document.querySelectorAll(".back-to-top").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

if (portfolioConfig.linkedin) {
  document.querySelectorAll(".linkedin-link").forEach((link) => {
    link.href = portfolioConfig.linkedin;
  });
} else {
  document.querySelectorAll(".linkedin-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("LinkedIn profile is not configured yet.");
    });
  });
}

if (portfolioConfig.email) {
  document.querySelectorAll(".email-link").forEach((link) => {
    link.href = `mailto:${portfolioConfig.email}`;
  });
  document.querySelectorAll(".email-text").forEach((element) => {
    element.textContent = portfolioConfig.email;
  });
}

if (portfolioConfig.phone) {
  document.querySelectorAll(".phone-link").forEach((link) => {
    link.href = `tel:${portfolioConfig.phone}`;
  });
  document.querySelectorAll(".phone-text").forEach((element) => {
    element.textContent = portfolioConfig.phone;
  });
} else {
  document.querySelectorAll(".phone-link").forEach((link) => {
    link.addEventListener("click", (event) => event.preventDefault());
  });
}

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

document.querySelectorAll(".reveal").forEach((element) => {
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add("visible");
});

const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  const status = contactForm.querySelector(".form-status");
  const setInvalid = (field, invalid) => {
    field.classList.toggle("is-invalid", invalid);
    field.setAttribute("aria-invalid", String(invalid));
  };

  contactForm.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => setInvalid(field, false));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    contactForm.querySelectorAll("[required]").forEach((field) => {
      const invalid = !field.checkValidity();
      setInvalid(field, invalid);
      if (invalid) valid = false;
    });

    if (!valid) {
      status.textContent = "Please check the highlighted fields.";
      contactForm.querySelector(".is-invalid")?.focus();
      return;
    }

    if (!portfolioConfig.email) {
      status.textContent = "Email delivery is not configured. Configure portfolioConfig.email in js/script.js.";
      return;
    }

    const data = new FormData(contactForm);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    status.textContent = "Opening your email application...";
    window.location.href = `mailto:${portfolioConfig.email}?subject=${subject}&body=${body}`;
  });
}
