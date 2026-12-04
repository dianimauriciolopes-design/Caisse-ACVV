// Filtre simple par mot de passe pour les pages admin / dashboard.
// Voir l'avertissement dans config.js : ce n'est pas une vraie sécurité.
//
// Affiche un formulaire intégré à la page plutôt qu'un prompt() natif :
// ce dernier est bloqué (ou renvoie null silencieusement) dans pas mal
// d'environnements embarqués (webview d'IDE, navigateurs kiosque sur
// tablette, etc.), ce qui figeait toute la page sans erreur visible.
function requireAdminPassword() {
  return new Promise((resolve) => {
    if (sessionStorage.getItem("acvv_admin_ok") === "1") {
      resolve();
      return;
    }

    // Styles : classes .gate / .gate-box dans /css/acvv.css
    const overlay = document.createElement("div");
    overlay.className = "gate";
    overlay.innerHTML = `
      <div class="gate-box card">
        <img src="/img/logo-acvv.svg" alt="">
        <h2>🔒 Accès administrateur</h2>
        <label class="sr-only" for="acvv-admin-pwd">Mot de passe</label>
        <input class="field" type="password" id="acvv-admin-pwd" placeholder="Mot de passe" autocomplete="off" style="text-align:center">
        <div class="gate-err" id="acvv-admin-err" role="alert"></div>
        <button class="btn btn-primary btn-block" id="acvv-admin-submit">Valider</button>
        <a class="btn btn-quiet btn-block" href="/" style="margin-top:0.6rem">← Retour</a>
      </div>
    `;
    document.body.appendChild(overlay);

    const input = overlay.querySelector("#acvv-admin-pwd");
    const err = overlay.querySelector("#acvv-admin-err");

    function submit() {
      if (input.value === ADMIN_PASSWORD) {
        sessionStorage.setItem("acvv_admin_ok", "1");
        overlay.remove();
        resolve();
      } else {
        err.textContent = "Mot de passe incorrect";
        input.value = "";
        input.focus();
      }
    }

    overlay.querySelector("#acvv-admin-submit").addEventListener("click", submit);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submit();
    });
    setTimeout(() => input.focus(), 50);
  });
}
