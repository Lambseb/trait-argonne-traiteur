// Formulaire de contact : pré-sélection du type (?type=...) et envoi par e-mail via Web3Forms
(function () {
  var form = document.getElementById("devis-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var button = form.querySelector('button[type="submit"]');
  var endpoint = form.getAttribute("action");
  var phoneFallback = "Vous pouvez aussi nous contacter par téléphone.";

  function setStatus(kind, text) {
    status.textContent = text;
    status.className = "form__status" + (kind ? " form__status--" + kind : "");
  }

  // Pré-sélection du type d'événement depuis ?type=...
  var type = new URLSearchParams(location.search).get("type");
  if (type) {
    var select = form.elements["type"];
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].value === type) {
        select.value = type;
        break;
      }
    }
  }

  // Pas de date dans le passé
  var dateInput = form.elements["date"];
  if (dateInput) {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    dateInput.min = now.getFullYear() + "-" + month + "-" + day;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Champ piège anti-spam : un humain ne le coche jamais
    if (form.elements["botcheck"] && form.elements["botcheck"].checked) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var key = form.elements["access_key"].value.trim();
    if (!key || key.indexOf("VOTRE_") === 0) {
      console.warn("Formulaire : clé Web3Forms non renseignée (champ access_key de contact.html).");
      setStatus("error", "L’envoi en ligne n’est pas encore disponible. " + phoneFallback);
      return;
    }

    form.elements["subject"].value =
      "Nouvelle demande – " + form.elements["type"].value + " – " +
      form.elements["prenom"].value + " " + form.elements["nom"].value;

    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 15000);

    button.disabled = true;
    setStatus("", "Envoi en cours…");

    fetch(endpoint, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
      signal: controller.signal
    })
      .then(function (response) {
        return response.json().then(function (json) {
          if (!response.ok || !json.success) throw new Error(json.message || "Erreur d’envoi");
          return json;
        });
      })
      .then(function () {
        form.reset();
        setStatus("ok", "Merci, votre demande a bien été envoyée. Nous vous répondons rapidement.");
      })
      .catch(function (err) {
        console.error("Formulaire :", err);
        setStatus("error", "Votre demande n’a pas pu être envoyée. Merci de réessayer ou de nous contacter par téléphone.");
      })
      .then(function () {
        clearTimeout(timer);
        button.disabled = false;
      });
  });
})();
