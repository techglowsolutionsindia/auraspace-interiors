/* ==================================================
   AURASPACE INTERIORS ENQUIRY FORM STARTED
================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwyx65LnvkUXuhBN-whteQXgn9tSVnrV9X06nXa1zrwW2hD5uEb5_SgF3ASEm4rj-BYPg/exec";

 const form = document.getElementById("contact-form");
  if (!form) return;

  const phone = document.getElementById("contact-phone");
  const status = document.getElementById("contact-form-status");
  const submitButton = form.querySelector('button[type="submit"]');

   if (!phone || !status || !submitButton) return;

  submitButton.disabled = true;

  if (!SCRIPT_URL) return;

  const buttonContent = submitButton.innerHTML;

  const POST_TIMEOUT_MS = 20000;
  const CONFIRMATION_TIMEOUT_MS = 10000;
  const CONFIRMATION_ATTEMPTS = 6;
  const CONFIRMATION_INTERVAL_MS = 1500;
  const SUCCESS_MESSAGE_DURATION_MS = 5000;

  let submitting = false;
   const PENDING_REQUEST_KEY = "auraspace_pending_enquiry_v1";

    let pendingRequest = null;
  let recoveryBlocked = false;

  form.noValidate = true;
  let successTimer = null;
  let confirmationSequence = 0;

  // Status Message Started
  function showStatus(message, type = "") {
    if (successTimer !== null) {
      clearTimeout(successTimer);
      successTimer = null;
    }

    status.textContent = message;

    status.classList.remove(
      "is-success",
      "is-error",
      "is-loading"
    );

    if (type) {
      status.classList.add("is-" + type);
    }
  }
  // Status Message Ended

  // Phone Validation Started
  function validatePhone(value) {
    const number = value.trim();

    const match = number.match(/^(\+[1-9]\d{0,2}) ([0-9]+)$/);

    if (!match) {
      return "Enter a valid phone number with country code, for example +91 9876543210.";
    }

    const countryCode = match[1];
    const digits = match[2];

    if (countryCode === "+91") {
      if (!/^[6-9]\d{9}$/.test(digits)) {
        return "Enter a valid 10-digit Indian mobile number after +91.";
      }
    } else {
      if (digits.length < 4 || digits.length > 14) {
        return "Enter a valid international phone number.";
      }

      const totalDigits =
        countryCode.length - 1 + digits.length;

      if (totalDigits < 8 || totalDigits > 15) {
        return "International phone numbers must contain 8 to 15 digits, including the country code.";
      }
    }

    return "";
  }

  phone.value = "+91 ";

  phone.addEventListener("focus", () => {
    if (!phone.value.trim()) {
      phone.value = "+91 ";
    }

    if (phone.value === "+91 ") {
      requestAnimationFrame(() => {
        phone.setSelectionRange(4, 4);
      });
    }
  });

  phone.addEventListener("blur", () => {
    if (!phone.value.trim()) {
      phone.value = "+91 ";
    }
  });

  phone.addEventListener("input", () => {
    phone.setCustomValidity("");

    if (
      !submitting &&
      !pendingRequest &&
      !recoveryBlocked &&
      status.classList.contains("is-error") &&
      status.textContent.startsWith("Enter ") &&
      !validatePhone(phone.value)
    ) {
      showStatus("");
    }
  });

  // Phone Validation Ended

  // Request Management Helpers Started

  function delay(milliseconds) {
    return new Promise(resolve => {
      setTimeout(resolve, milliseconds);
    });
  }

  function createRequestId() {
    if (
      typeof crypto === "undefined" ||
      typeof crypto.randomUUID !== "function"
    ) {
      throw new Error(
        "Secure request ID generation is unavailable."
      );
    }

    return crypto.randomUUID();
  }

  function collectPayload() {
    const formData = new FormData(form);

    return {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      projectType: String(formData.get("projectType") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      website: String(formData.get("website") || "").trim(),
    };
  }

  async function createPayloadFingerprint(payload) {
    const normalizedPayload = JSON.stringify([
      "name",
      "email",
      "phone",
      "projectType",
      "message",
      "website"
    ].map(key => String(payload[key] || "").trim()));

    const bytes = new TextEncoder().encode(normalizedPayload);

    const digest = await crypto.subtle.digest(
      "SHA-256",
      bytes
    );

    return btoa(
      String.fromCharCode(...new Uint8Array(digest))
    )
      .replace(/\+/g, "-")
      .replace(/\//g, "_");
  }

  function savePendingRequest() {
    sessionStorage.setItem(
      PENDING_REQUEST_KEY,
      JSON.stringify(pendingRequest)
    );
  }

  function restorePendingRequest() {
    try {
      const stored = sessionStorage.getItem(PENDING_REQUEST_KEY);

      if (!stored) return;

      const restored = JSON.parse(stored);

      if (
        !restored ||
        !restored.payload ||
        typeof restored.signature !== "string" ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(restored.requestId) ||
        restored.payload.requestId !== restored.requestId
      ) {
        throw new Error("Invalid pending request.");
      }

      const { requestId, ...originalPayload } = restored.payload;

      if (JSON.stringify(originalPayload) !== restored.signature) {
        throw new Error("Invalid pending request data.");
      }

      pendingRequest = {
        requestId: restored.requestId,
        signature: restored.signature,
        payload: Object.freeze(restored.payload),
      };

      Object.entries(originalPayload).forEach(([name, value]) => {
        const field = form.elements.namedItem(name);

        if (field && typeof field.value === "string") {
          field.value = value;
        }
      });

      showStatus(
        "Your previous enquiry is awaiting confirmation. Please retry without changing your details.",
        "error"
      );

    } catch (error) {
      recoveryBlocked = true;
      submitButton.disabled = true;

      showStatus(
        "Pending enquiry recovery is unavailable. Please contact the website administrator.",
        "error"
      );
    }
  }

  restorePendingRequest();

  submitButton.disabled = recoveryBlocked;

   async function verifySavedEnquiry(requestId) {
    if (!pendingRequest || pendingRequest.requestId !== requestId) {
      throw new Error("Pending request unavailable.");
    }

    const fingerprint = await createPayloadFingerprint(
      pendingRequest.payload
    );
    return new Promise((resolve, reject) => {
      confirmationSequence++;

      const callbackName =
        "bookingCallback_" +
        requestId.replace(/-/g, "_") +
        "_" +
        confirmationSequence;

      const script = document.createElement("script");

      const timeout = setTimeout(() => {
        cleanup();
        reject(new Error("Confirmation timed out."));
      }, CONFIRMATION_TIMEOUT_MS);

      function cleanup() {
        clearTimeout(timeout);
        delete window[callbackName];
        script.remove();
      }

      window[callbackName] = result => {
        cleanup();

      if (result && result.requestId === requestId) {
        if (
          result.saved === true &&
          result.status === "saved" &&
          typeof result.enquiryId === "string" &&
          result.enquiryId.length > 0
        ) {
          resolve("saved");
          return;
        }

        if (
          result.saved === false &&
          result.status === "rejected"
        ) {
        resolve("rejected");
        return;
      }

      if (
        result.saved === false &&
        result.status === "conflict"
      ) {
        resolve("conflict");
        return;
      }
      }

      resolve("unconfirmed");
      };

      script.onerror = () => {
        cleanup();
        reject(new Error("Confirmation request failed."));
      };

      const url = new URL(SCRIPT_URL);

      url.searchParams.set("callback", callbackName);
       url.searchParams.set("requestId", requestId);
      url.searchParams.set("fingerprint", fingerprint);
      url.searchParams.set("_", String(Date.now()));

      script.src = url.toString();
      script.async = true;

      document.head.appendChild(script);
    });
  }

  async function pollForConfirmation(requestId) {
    for (
      let attempt = 0;
      attempt < CONFIRMATION_ATTEMPTS;
      attempt++
    ) {
      try {
        const result = await verifySavedEnquiry(requestId);

        if (
          result === "saved" ||
          result === "rejected" ||
          result === "conflict"
        ) {
          return result;
        }
      } catch (error) {
        console.warn(
          "Enquiry confirmation attempt unavailable:",
          error
        );
      }

      if (attempt < CONFIRMATION_ATTEMPTS - 1) {
        await delay(CONFIRMATION_INTERVAL_MS);
      }
    }

        return "unconfirmed";
  }

  async function sendEnquiry(payload) {
    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, POST_TIMEOUT_MS);

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams(payload),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }
  }

  function clearPendingRequest() {
    try {
      sessionStorage.removeItem(PENDING_REQUEST_KEY);
      pendingRequest = null;
      return true;
    } catch (error) {
      recoveryBlocked = true;
      submitButton.disabled = true;
      return false;
    }
  }

  function handleConflictingRequest() {
    recoveryBlocked = true;
    submitButton.disabled = true;

    showStatus(
      "An enquiry reference conflict has been detected. Your original details have been retained. Please contact the website administrator.",
      "error"
    );
  }

  function handleRejectedRequest() {
        if (!clearPendingRequest()) {
      showStatus(
        "Your enquiry was rejected, but browser storage could not be cleared. Please contact the website administrator.",
        "error"
      );
      return;
    }

    showStatus(
      "Your enquiry was rejected. Please check and correct your details before submitting again.",
      "error"
    );
  }

  function completeSubmission(resetFields = true) {
       if (!clearPendingRequest()) {
      showStatus(
        "Your enquiry was saved successfully. Browser storage could not be cleared, so further submissions have been paused.",
        "success"
      );
      return;
    }

    if (resetFields) {
      form.reset();
      phone.value = "+91 ";
      phone.setCustomValidity("");
    }

    showStatus(
      resetFields
        ? "Your enquiry has been submitted successfully."
        : "Your previous enquiry was saved successfully. Your edited details have been retained.",
      "success"
    );

    successTimer = setTimeout(() => {
      status.textContent = "";
      status.classList.remove("is-success");
      successTimer = null;
    }, SUCCESS_MESSAGE_DURATION_MS);
  }

  // Request Management Helpers Ended

  // Form Submission Started
  form.addEventListener("submit", async event => {
    event.preventDefault();

       if (submitting || recoveryBlocked) return;

    phone.setCustomValidity("");

    if (!pendingRequest) {
      const phoneError = validatePhone(phone.value);

    if (phoneError) {
      phone.setCustomValidity(phoneError);
      phone.reportValidity();
      showStatus(phoneError, "error");
      return;
    }

         if (!form.reportValidity()) return;
    }

    const currentPayload = collectPayload();

    // Honeypot spam protection
   if (!pendingRequest && currentPayload.website) {
      showStatus(
        "Unable to process this enquiry.",
        "error"
      );
      return;
    }

    const payloadSignature = JSON.stringify(currentPayload);

    const isRetry = pendingRequest !== null;

    const payloadChanged =
      isRetry &&
      pendingRequest.signature !== payloadSignature;

    submitting = true;

    const lockedFields = Array.from(form.elements)
      .filter(element =>
        element !== submitButton &&
        !element.disabled &&
        /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(
          element.tagName
        )
      );

    lockedFields.forEach(element => {
      element.disabled = true;
    });

    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    submitButton.textContent = "Submitting...";

    form.setAttribute("aria-busy", "true");

    showStatus(
      isRetry
        ? "Checking your previous enquiry, please wait..."
        : "Submitting your enquiry, please wait...",
      "loading"
    );

    try {
      // Verify the previous request before retrying
      if (isRetry) {
       let previousStatus = "unconfirmed";

        try {
          previousStatus = await verifySavedEnquiry(
            pendingRequest.requestId
          );
        } catch (error) {
          console.warn(
            "Previous enquiry confirmation unavailable:",
            error
          );
        }

        if (previousStatus === "saved") {
          completeSubmission(!payloadChanged);
          return;
        }

        if (previousStatus === "rejected") {
          handleRejectedRequest();
          return;
        }

        if (previousStatus === "conflict") {
          handleConflictingRequest();
          return;
        }

        // Never reuse an existing ID with changed data
        if (payloadChanged) {
          showStatus(
            "Your previous enquiry is still unconfirmed. Restore the original details and retry without changing them.",
            "error"
          );
          return;
        }
      }

      // Generate a new ID only for a new enquiry
      if (!pendingRequest) {
        const requestId = createRequestId();

        pendingRequest = {
          requestId: requestId,
          signature: payloadSignature,
          payload: Object.freeze({
            ...currentPayload,
            requestId: requestId,
          }),
        };
      }

      showStatus(
        "Submitting your enquiry, please wait...",
        "loading"
      );

          // Persist the original request before transmission
      try {
        savePendingRequest();
      } catch (error) {
        if (!isRetry) {
          pendingRequest = null;
        }

        showStatus(
          "Browser storage is unavailable. Enquiry transmission has been paused to prevent unsafe retries.",
          "error"
        );
        return;
      }

      // Start transmission without waiting for email processing
      const activeRequest = pendingRequest;

      const transmission = sendEnquiry(
        activeRequest.payload
      ).catch(error => {
        console.warn(
          "Enquiry transmission could not be confirmed:",
          error
        );
      });

      // Allow the backend to begin saving the enquiry
      await delay(1000);

      showStatus(
        "Verifying your enquiry submission, please wait...",
        "loading"
      );

      // Verify storage while backend processing continues
      let result = await pollForConfirmation(
        activeRequest.requestId
      );

      // Final verification if initial confirmation is unavailable
      if (result === "unconfirmed") {
        await transmission;

        result = await pollForConfirmation(
          activeRequest.requestId
        );
      }

      if (result === "rejected") {
        handleRejectedRequest();
        return;
      }

      if (result === "conflict") {
        handleConflictingRequest();
        return;
      }

      if (result !== "saved") {
        showStatus(
          "Your enquiry status could not be confirmed. Your details have been retained. Please wait a moment and retry without changing them.",
          "error"
        );

        return;
      }

      // Reset only after confirmed storage
      completeSubmission();

    } catch (error) {
      console.error(
"AuraSpace enquiry processing:",
        error
      );

      showStatus(
        pendingRequest
          ? "Your enquiry status could not be confirmed. Please retry without changing your details."
          : "Unable to start your enquiry submission. Please check your browser and try again.",
        "error"
      );

    } finally {
      submitting = false;

      lockedFields.forEach(element => {
        element.disabled = false;
      });

       submitButton.disabled = recoveryBlocked;
      submitButton.removeAttribute("aria-busy");
      submitButton.innerHTML = buttonContent;

      form.removeAttribute("aria-busy");
    }
  });
  // Form Submission Ended
});

/* ==================================================
   AURASPACE INTERIORS ENQUIRY FORM ENDED
================================================== */
