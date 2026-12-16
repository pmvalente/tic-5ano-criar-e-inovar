/* =========================================================
   Programar com Scratch — 5.º ano
   - Missões (listas de tarefas que ficam guardadas no computador)
   - Desafios (perguntas de escolha múltipla)
   - Fichas (planeamento, autoavaliação) com gravação automática
   - Progresso na página inicial
   Tudo fica guardado só neste browser (localStorage).
   ========================================================= */

(function () {
  "use strict";

  var PREFIXO = "scratch5-";

  function ler(chave) {
    try { return localStorage.getItem(PREFIXO + chave); } catch (e) { return null; }
  }
  function gravar(chave, valor) {
    try { localStorage.setItem(PREFIXO + chave, valor); } catch (e) { /* sem memória: não faz mal */ }
  }

  /* ---------------- Festa de confetes ---------------- */
  function festa() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var simbolos = ["🎉", "⭐", "🎊", "✨", "🏆", "💛"];
    for (var i = 0; i < 40; i++) {
      var c = document.createElement("div");
      c.className = "confete";
      c.textContent = simbolos[i % simbolos.length];
      c.style.left = Math.random() * 100 + "vw";
      c.style.animationDuration = 2 + Math.random() * 2.5 + "s";
      c.style.animationDelay = Math.random() * 0.8 + "s";
      document.body.appendChild(c);
      setTimeout(function (el) { el.remove(); }, 5500, c);
    }
  }

  /* ---------------- Missões ---------------- */
  document.querySelectorAll(".missao[data-aula]").forEach(function (missao) {
    var aula = missao.getAttribute("data-aula");
    var caixas = missao.querySelectorAll('input[type="checkbox"]');
    var texto = missao.querySelector(".progresso-texto");
    var barra = missao.querySelector(".barra > div");

    gravar("total-" + aula, String(caixas.length));

    function atualizar(comFesta) {
      var feitas = 0;
      caixas.forEach(function (cx) {
        if (cx.checked) feitas++;
        cx.closest("li").classList.toggle("feito", cx.checked);
      });
      gravar("feitas-" + aula, String(feitas));
      if (barra) barra.style.width = (feitas / caixas.length) * 100 + "%";
      if (texto) {
        if (feitas === caixas.length) {
          texto.textContent = "🏆 Missão cumprida! Fizeste tudo. Parabéns!";
        } else {
          texto.textContent = "Já fizeste " + feitas + " de " + caixas.length + " tarefas.";
        }
      }
      if (comFesta && feitas === caixas.length) festa();
    }

    caixas.forEach(function (cx, i) {
      var id = "missao-" + aula + "-" + (cx.getAttribute("data-id") || i);
      cx.checked = ler(id) === "1";
      cx.addEventListener("change", function () {
        gravar(id, cx.checked ? "1" : "0");
        atualizar(cx.checked);
      });
    });

    atualizar(false);
  });

  /* ---------------- Desafios (quiz) ---------------- */
  document.querySelectorAll(".quiz").forEach(function (quiz) {
    var perguntas = quiz.querySelectorAll(".pergunta");
    var respondidas = 0;
    var certas = 0;
    var resultado = quiz.querySelector(".resultado-quiz");

    perguntas.forEach(function (p) {
      var botoes = p.querySelectorAll(".opcoes button");
      var fb = p.querySelector(".feedback");
      var tentativas = 0;

      botoes.forEach(function (b) {
        b.addEventListener("click", function () {
          tentativas++;
          if (b.hasAttribute("data-certa")) {
            b.classList.add("certo");
            botoes.forEach(function (x) { x.disabled = true; });
            fb.className = "feedback ok";
            fb.textContent = (tentativas === 1 ? "Muito bem! 🎉 " : "Isso mesmo! 👍 ") + (p.getAttribute("data-explica") || "");
            respondidas++;
            if (tentativas === 1) certas++;
            if (respondidas === perguntas.length && resultado) {
              resultado.style.display = "block";
              resultado.textContent = "Acertaste " + certas + " de " + perguntas.length + " à primeira! " +
                (certas === perguntas.length ? "🏆 Perfeito!" : "Continua assim! 💪");
              if (certas === perguntas.length) festa();
            }
          } else {
            b.classList.add("errado");
            b.disabled = true;
            fb.className = "feedback nao";
            fb.textContent = "Ups! Não é essa. Tenta outra vez! 🙂";
          }
        });
      });
    });
  });

  /* ---------------- Ficha de planeamento ---------------- */
  var campos = document.querySelectorAll("[data-guardar]");
  var avisoGuardado = document.querySelector(".guardado");
  var temporizador;
  campos.forEach(function (campo) {
    var chave = "ficha-" + campo.getAttribute("data-guardar");
    var valor = ler(chave);
    if (valor !== null) campo.value = valor;
    campo.addEventListener("input", function () {
      gravar(chave, campo.value);
      if (avisoGuardado) {
        avisoGuardado.textContent = "✔ Guardado neste computador";
        clearTimeout(temporizador);
        temporizador = setTimeout(function () { avisoGuardado.textContent = ""; }, 2000);
      }
    });
  });

  var botaoImprimir = document.querySelector("[data-imprimir]");
  if (botaoImprimir) botaoImprimir.addEventListener("click", function () { window.print(); });

  var botaoLimpar = document.querySelector("[data-limpar-ficha]");
  if (botaoLimpar) {
    botaoLimpar.addEventListener("click", function () {
      if (!confirm("Queres mesmo apagar tudo o que escreveste na ficha?")) return;
      campos.forEach(function (campo) {
        campo.value = "";
        gravar("ficha-" + campo.getAttribute("data-guardar"), "");
      });
    });
  }

  /* ---------------- Progresso na página inicial ---------------- */
  document.querySelectorAll(".cartao-aula[data-aula]").forEach(function (cartao) {
    var aula = cartao.getAttribute("data-aula");
    var estado = cartao.querySelector(".estado");
    if (!estado) return;
    var total = parseInt(ler("total-" + aula), 10);
    var feitas = parseInt(ler("feitas-" + aula), 10) || 0;
    if (!total) {
      estado.textContent = "○ Ainda não começaste";
    } else if (feitas >= total) {
      estado.textContent = "✔ Missão cumprida!";
      estado.classList.add("completo");
    } else {
      estado.textContent = "◐ " + feitas + " de " + total + " tarefas feitas";
    }
  });
})();
