document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".footer-here");
  if (!container) return;

  if (!document.getElementById("cm-footer-styles")) {
    const style = document.createElement("style");
    style.id = "cm-footer-styles";
    style.textContent = `
      .footer,
      .footer *,
      .footer *::before,
      .footer *::after {
        box-sizing: border-box;
      }

      .social-icon {
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ccc;
        transition: color 0.2s ease, transform 0.2s ease;
      }

      .social-icon svg {
        width: 20px;
        height: 20px;
        fill: currentColor;
      }

      .social-icon:hover,
      .social-icon:focus-visible {
        color: #fff;
        transform: translateY(-2px);
      }

      /* =========================
         TIPOGRAFÍA SOLO FOOTER
      ========================= */

      .footer {
        font-family: 'Poppins', sans-serif;
      }

      .footer h1,
      .footer h2,
      .footer h3 {
        font-family: 'Playfair Display', serif;
      }

      /* =========================
         ESTRUCTURA GENERAL
      ========================= */

      .footer-main {
        display: flex;
        flex-wrap: wrap;
      }

      /* =========================
         IZQUIERDA (NEWSLETTER)
      ========================= */

      .footer-newsletter {
        background: transparent;
        color: inherit;
        flex: 1;
        min-width: 280px;
        padding: 50px 40px;
      }

      .footer-newsletter h3 {
        font-size: 36px;
        line-height: 1.2;
        font-weight: 700;
        margin: 0 0 10px;
        white-space: nowrap;
      }

      .footer-newsletter p {
        line-height: 1.6;
        margin: 0;
      }

      /* BRAND */

      .footer-brand-box {
        background: #000;
        color: #fff;
        display: inline-block;
        padding: 3px 6px;
        margin-bottom: 20px;
        font-family: 'Inter', sans-serif;
        font-size: 15px;
        font-weight: 700;
        font-style: normal;
        letter-spacing: -0.4px;
      }

      /* FORM */
      .footer-newsletter form {
        display: flex;
        flex-direction: column;
        gap: 18px;
      }

      .footer-newsletter input[type="text"],
      .footer-newsletter input[type="email"] {
        width: 100%;
        padding: 14px;
        border: 1px solid currentColor;
        background: transparent;
        color: inherit;
        border-radius: 6px;
        font-size: 14px;
      }

      /* CHECKBOX */
      .check-container {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 16px;
        cursor: pointer;
      }

      .check-container input {
        width: 18px;
        height: 18px;
        flex-shrink: 0;
        accent-color: currentColor;
      }

      /* BOTÓN */
      .footer-newsletter button[type="submit"] {
        width: 100%;
        padding: 10px 14px;
        background: #000;
        color: #fff;
        border: 1px solid #000;
        border-radius: 6px;
        font-size: 17px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
        margin-bottom: 60px;
      }

      .footer-newsletter button[type="submit"]:hover,
      .footer-newsletter button[type="submit"]:focus-visible {
        background: #fff;
        color: #000;
        border-color: #000;
        box-shadow: inset 0 0 0 1px #000;
      }

      /* =========================
         GMAIL DEL FOOTER
      ========================= */

      .footer-email {
        font-size: 16px;
        color: #ccc;
        word-break: break-word;
      }

      /* =========================
         DERECHA (SE QUEDA NEGRO INTACTO)
      ========================= */

      .footer-info {
        background: #000;
        color: #fff;
        flex: 2;
        display: flex;
        justify-content: space-around;
        flex-wrap: wrap;
        padding: 70px 40px;
      }

      /* COLUMNAS */
      .footer-col h4 {
        font-size: 16px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin: 0 0 15px;
      }

      .footer-col ul {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .footer-col ul li {
        margin-bottom: 10px;
      }

      .footer-col a {
        color: #ccc;
        text-decoration: none;
      }

      .footer-col a:hover,
      .footer-col a:focus-visible {
        color: #fff;
      }

      /* =========================
         REDES
      ========================= */

      .footer-social {
        width: 100%;
        display: flex;
        gap: 15px;
        margin-top: 60px;
        margin-left: 60px;
        align-items: center;
      }

      /* =========================
         FOOTER BOTTOM
      ========================= */

      .footer-bottom {
        width: 100%;
        margin-top: 40px;
        padding-top: 20px;
        border-top: 1px solid #fff;
        text-align: left;
        color: #aaa;
        font-size: 14px;
      }

      /* =========================
         PRIVACIDAD
      ========================= */

      .privacy-link {
        font-weight: 700;
        text-decoration: underline;
        color: inherit;
      }

      /* =========================
         RESPONSIVE
      ========================= */

      @media (max-width: 768px) {
        .footer-newsletter {
          padding: 40px 20px;
          text-align: left;
        }

        .footer-info {
          flex-direction: column;
          padding: 40px 20px;
        }

        .footer-social {
          margin-top: 36px;
          margin-left: 0;
          justify-content: flex-start;
          flex-wrap: wrap;
        }

        .footer-newsletter input[type="text"],
        .footer-newsletter input[type="email"] {
          padding: 18px;
          font-size: 16px;
        }

        .footer-newsletter button[type="submit"] {
          padding: 16px;
          font-size: 18px;
          margin-bottom: 24px;
        }

        .footer-newsletter h3 {
          font-size: 27px;
          white-space: normal;
        }

        .footer-col {
          margin-bottom: 25px;
        }

        .footer-info .footer-col {
          border-top: 1px solid #fff;
          padding-top: 20px;
          margin-top: 20px;
        }

        .footer-info .footer-col:first-child {
          border-top: none;
          padding-top: 0;
          margin-top: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }

  container.innerHTML = `
    <footer class="footer">
      <div class="footer-main">

        <!-- IZQUIERDA -->
        <div class="footer-newsletter">

          <div class="footer-brand-box">
            Código Millonario
          </div>
          <br>

          <h3>Mantente conectado</h3>

          <br>
          <p>Información, análisis y actualidad sobre finanzas, economía y negocios, directamente en tu correo.</p>
          <br>

          <form action="https://api.web3forms.com/submit" method="POST">

            <input type="hidden" name="access_key" value="5a8131dd-bd10-44c5-8731-b2a4c7fda29c">
            <input type="hidden" name="subject" value="Nuevo usuario registrado desde el FOOTER - Código Millonario">
            <input type="hidden" name="from_name" value="Código Millonario Footer">
            <input type="hidden" name="message" value="Nuevo registro desde el footer para recibir guías semanales.">
            <input type="hidden" name="redirect" value="https://codigomillonario.blog/gracias.html">

            <input type="text" name="nombre" placeholder="Nombre" required>
            <input type="email" name="email" placeholder="Correo electrónico" required>

            <label class="check-container">
              <input type="checkbox" name="terminos" required>
              <span>Acepto los términos de protección de datos</span>
            </label>

            <p style="font-size:16px; color:inherit; opacity: 0.8;">
              Puedes cancelar tu suscripción en cualquier momento.
              <br><br>
              La información que envíes estará regida por la
              <a href="/privacidad.html" class="privacy-link">
                Política de Privacidad
              </a>
              de nuestro sitio. Al enviar tu información, aceptas recibir contenido por correo electrónico.
            </p>

            <button type="submit">ENVIAR</button>

          </form>
        </div>

        <!-- DERECHA -->
        <div class="footer-info">

          <div class="footer-col">
            <h4>Recursos</h4>
            <ul>
              <li><a href="/educacion-financiera.html">Artículos</a></li>
              <li><a href="/herramientas.html">Calculadoras</a></li>
              <li><a href="/blog/inversiones/index.html">Guías de inversión</a></li>
              <li><a href="/blog/negocios/index.html">Emprendimiento</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Información Legal</h4>
            <ul>
              <li><a href="/nuestro-equipo.html">Sobre el Medio</a></li>
              <li><a href="/informacion-legal.html">Centro Legal</a></li>
              <li><a href="/privacidad.html">Política de Privacidad</a></li>
              <li><a href="/terminos.html">Términos y Condiciones</a></li>
              <li><a href="/aviso-legal.html">Aviso Legal</a></li>
              <li><a href="/politica-editorial.html">Política Editorial</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Contacto</h4>
            <ul>
              <li><a href="/contacto.html">Soporte</a></li>
              <li><a href="/nuestro-equipo.html">Dirección editorial</a></li>
              <li class="footer-email">codigomillonarioblog@gmail.com</li>
            </ul>
          </div>

          <!-- REDES -->
          <div class="footer-social">

            <a href="https://www.facebook.com/sharer/sharer.php" target="_blank" rel="noopener noreferrer" aria-label="Compartir en Facebook" class="social-icon" data-share-network="facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.49 0-1.953.925-1.953 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            <a href="https://api.whatsapp.com/send" target="_blank" rel="noopener noreferrer" aria-label="Compartir en WhatsApp" class="social-icon" data-share-network="whatsapp">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.52 3.48A11.91 11.91 0 0 0 12.01 0C5.39 0 .02 5.37.02 11.99c0 2.11.55 4.17 1.6 6L0 24l6.18-1.62a11.94 11.94 0 0 0 5.83 1.49h.01c6.62 0 11.99-5.37 11.99-11.99a11.9 11.9 0 0 0-3.49-8.4zM12.01 21.8a9.8 9.8 0 0 1-5-1.38l-.36-.21-3.67.96.98-3.58-.23-.37a9.79 9.79 0 1 1 8.28 4.58zm5.36-7.34c-.29-.14-1.7-.84-1.96-.93-.26-.1-.45-.14-.64.14-.19.29-.73.93-.9 1.12-.16.19-.33.21-.62.07a8.04 8.04 0 0 1-2.37-1.46 8.9 8.9 0 0 1-1.64-2.04c-.17-.29-.02-.45.13-.6.14-.14.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.12-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36s-1 1-1 2.43 1.02 2.8 1.17 3c.14.19 2.01 3.07 4.87 4.3.68.29 1.21.46 1.63.59.69.22 1.32.19 1.82.12.56-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33z"/>
              </svg>
            </a>

            <a href="https://twitter.com/intent/tweet" target="_blank" rel="noopener noreferrer" aria-label="Compartir en X" class="social-icon" data-share-network="twitter">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26L22.75 21.75h-6.63l-5.19-6.8-5.95 6.8H1.672l7.73-8.84L1.25 2.25h6.797l4.694 6.145L18.244 2.25z"/>
              </svg>
            </a>

            <a href="https://www.linkedin.com/sharing/share-offsite/" target="_blank" rel="noopener noreferrer" aria-label="Compartir en LinkedIn" class="social-icon" data-share-network="linkedin">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.813 20.452H3.861V9h2.952v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.727v20.545C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.273V1.727C24 .774 23.2 0 22.222 0z"/>
              </svg>
            </a>

          </div>

          <div class="footer-bottom">
            <p>
              © 2027 Código Millonario — Todos los derechos reservados.
              Medio digital de educación financiera y análisis del dinero, economía, negocios, construcción de patrimonio, psicología del dinero y toma de decisiones.
            </p>
          </div>

        </div>
      </div>
    </footer>
  `;

  const currentUrl = encodeURIComponent(window.location.href);
  const shareBuilders = {
    facebook: function (url) {
      return "https://www.facebook.com/sharer/sharer.php?u=" + url;
    },
    whatsapp: function (url) {
      return "https://api.whatsapp.com/send?text=" + encodeURIComponent("Visita ") + url;
    },
    twitter: function (url) {
      return "https://twitter.com/intent/tweet?url=" + url;
    },
    linkedin: function (url) {
      return "https://www.linkedin.com/sharing/share-offsite/?url=" + url;
    }
  };

  container.querySelectorAll("[data-share-network]").forEach(function (link) {
    const network = link.getAttribute("data-share-network");
    const builder = shareBuilders[network];
    if (!builder) return;

    const shareUrl = builder(currentUrl);
    link.setAttribute("href", shareUrl);
    link.addEventListener("click", function () {
      link.setAttribute("href", builder(encodeURIComponent(window.location.href)));
    });
  });
});