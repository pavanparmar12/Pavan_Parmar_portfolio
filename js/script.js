const portfolioConfig = {
  email: "pavanpanwar121299@gmail.com",
  phone: "+919754502912",
  linkedin: "https://www.linkedin.com/in/pavan-parmar-6a7b02230/"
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

    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    status.textContent = "Saving your message...";

    fetch("/api/contact/", {
      method: "POST",
      headers: {
        "X-CSRFToken": getCookie("csrftoken")
      },
      body: new FormData(contactForm)
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) {
          if (result.errors) {
            Object.entries(result.errors).forEach(([name, errors]) => {
              const field = contactForm.elements.namedItem(name);
              if (field) {
                setInvalid(field, true);
                field.setAttribute("aria-describedby", `${field.id}-error`);
                const feedback = field.parentElement.querySelector(".invalid-feedback");
                if (feedback) feedback.textContent = errors.join(" ");
              }
            });
            status.textContent = "Please correct the highlighted fields.";
            contactForm.querySelector(".is-invalid")?.focus();
            return;
          }
          throw new Error(result.error || "The message could not be saved.");
        }

        status.textContent = result.message;
        contactForm.reset();
        contactForm.querySelectorAll(".is-invalid").forEach((field) => {
          setInvalid(field, false);
        });
      })
      .catch((error) => {
        status.textContent = error.message || "Could not connect to the server. Please try again.";
      })
      .finally(() => {
        submitButton.disabled = false;
      });
  });
}

function getCookie(name) {
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${name}=`));
  return cookie ? decodeURIComponent(cookie.split("=")[1]) : "";
}
