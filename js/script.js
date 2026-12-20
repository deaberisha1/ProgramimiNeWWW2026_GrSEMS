(function () {
  "use strict";

  function zgjidh(selektori, rrenja) {
    return (rrenja || document).querySelector(selektori);
  }

  function zgjidhTeGjitha(selektori, rrenja) {
    return Array.prototype.slice.call((rrenja || document).querySelectorAll(selektori));
  }

  function nisKatalogun() {
    var lista = zgjidh("#lista-lendeve");
    if (!lista) {
      return;
    }

    var fushaKerkimit = zgjidh("#kerko");
    var fushaKategorise = zgjidh("#kategoria");
    var butoniRishfaq = zgjidh("#rishfaq");
    var mesazhiBosh = zgjidh("#pa-rezultate");
    var numeruesi = zgjidh("#numeruesi");
    var kartelat = zgjidhTeGjitha(".lenda", lista);

    function filtro() {
      var teksti = fushaKerkimit.value.trim().toLowerCase();
      var kategoria = fushaKategorise.value;
      var dukshme = 0;

      kartelat.forEach(function (kartela) {
        var titulli = zgjidh(".lenda-titulli", kartela).textContent.toLowerCase();
        var perputhetTitulli = teksti === "" || titulli.indexOf(teksti) !== -1;
        var perputhetKategoria = kategoria === "te-gjitha" || kartela.getAttribute("data-kategori") === kategoria;
        var shfaqet = perputhetTitulli && perputhetKategoria;

        kartela.hidden = !shfaqet;

        if (shfaqet) {
          dukshme += 1;
        }
      });

      mesazhiBosh.hidden = dukshme > 0;
      lista.hidden = dukshme === 0;
      numeruesi.textContent = dukshme + " nga " + kartelat.length + " lëndë";
    }

    fushaKerkimit.addEventListener("input", filtro);
    fushaKategorise.addEventListener("change", filtro);

    butoniRishfaq.addEventListener("click", function () {
      fushaKerkimit.value = "";
      fushaKategorise.value = "te-gjitha";
      filtro();
      fushaKerkimit.focus();
    });

    filtro();
  }

  function nisFormularin() {
    var forma = zgjidh("#forma-kontaktit");
    if (!forma) {
      return;
    }

    var permbledhja = zgjidh("#permbledhja");

    var rregullat = [
      {
        id: "emri",
        vlereso: function (vlera) {
          var pastruar = vlera.trim();
          if (pastruar === "") {
            return "Emri dhe mbiemri janë të detyrueshëm.";
          }
          if (pastruar.length < 3) {
            return "Emri duhet të ketë së paku 3 karaktere.";
          }
          return "";
        }
      },
      {
        id: "email",
        vlereso: function (vlera) {
          var pastruar = vlera.trim();
          if (pastruar === "") {
            return "Email-i është i detyrueshëm.";
          }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(pastruar)) {
            return "Shkruani një email të vlefshëm, p.sh. arta.berisha@student.uni-pr.edu.";
          }
          return "";
        }
      },
      {
        id: "numri",
        vlereso: function (vlera) {
          var pastruar = vlera.trim();
          if (pastruar === "") {
            return "";
          }
          if (!/^[0-9]+$/.test(pastruar)) {
            return "Numri studentor duhet të përmbajë vetëm shifra.";
          }
          if (pastruar.length < 8) {
            return "Numri studentor duhet të ketë së paku 8 shifra.";
          }
          return "";
        }
      },
      {
        id: "tema",
        vlereso: function (vlera) {
          if (vlera === "") {
            return "Zgjidhni një temë nga lista.";
          }
          return "";
        }
      },
      {
        id: "mesazhi",
        vlereso: function (vlera) {
          var pastruar = vlera.trim();
          if (pastruar === "") {
            return "Mesazhi është i detyrueshëm.";
          }
          if (pastruar.length < 10) {
            return "Mesazhi duhet të ketë së paku 10 karaktere.";
          }
          return "";
        }
      }
    ];

    function shenoGabimin(rregulla, mesazhi) {
      var fusha = zgjidh("#" + rregulla.id);
      var vendiGabimit = zgjidh("#err-" + rregulla.id);

      vendiGabimit.textContent = mesazhi;
      vendiGabimit.hidden = mesazhi === "";

      if (mesazhi === "") {
        fusha.removeAttribute("aria-invalid");
      } else {
        fusha.setAttribute("aria-invalid", "true");
      }
    }

    function pastroGabimet() {
      rregullat.forEach(function (rregulla) {
        shenoGabimin(rregulla, "");
      });
    }

    var uProvua = false;

    rregullat.forEach(function (rregulla) {
      var fusha = zgjidh("#" + rregulla.id);
      var ngjarja = fusha.tagName === "SELECT" ? "change" : "input";

      fusha.addEventListener(ngjarja, function () {
        if (!uProvua) {
          return;
        }
        shenoGabimin(rregulla, rregulla.vlereso(fusha.value));
      });
    });

    forma.addEventListener("submit", function (ngjarja) {
      ngjarja.preventDefault();

      uProvua = true;
      permbledhja.hidden = true;

      var fushaEPare = null;

      rregullat.forEach(function (rregulla) {
        var fusha = zgjidh("#" + rregulla.id);
        var mesazhi = rregulla.vlereso(fusha.value);

        shenoGabimin(rregulla, mesazhi);

        if (mesazhi !== "" && fushaEPare === null) {
          fushaEPare = fusha;
        }
      });

      if (fushaEPare !== null) {
        fushaEPare.focus();
        return;
      }

      var zgjedhja = zgjidh("#tema");
      var numri = zgjidh("#numri").value.trim();

      zgjidh("#permbledhja-emri").textContent = zgjidh("#emri").value.trim();
      zgjidh("#permbledhja-email").textContent = zgjidh("#email").value.trim();
      zgjidh("#permbledhja-numri").textContent = numri === "" ? "Nuk është plotësuar" : numri;
      zgjidh("#permbledhja-tema").textContent = zgjedhja.options[zgjedhja.selectedIndex].textContent;
      zgjidh("#permbledhja-mesazhi").textContent = zgjidh("#mesazhi").value.trim();

      forma.reset();
      uProvua = false;
      pastroGabimet();
      permbledhja.hidden = false;
      permbledhja.focus();
      permbledhja.scrollIntoView({ block: "nearest" });
    });

    forma.addEventListener("reset", function () {
      uProvua = false;
      pastroGabimet();
      permbledhja.hidden = true;
    });
  }

  function eshteNoteValide(nota) {
    return Number.isInteger(nota) && nota >= 6 && nota <= 10;
  }

  function mesatarjaPeshuar(lendet) {
    var meNote = lendet.filter(function (lenda) {
      return lenda.nota !== null && lenda.nota !== undefined;
    });

    var ects = meNote.reduce(function (shuma, lenda) {
      return shuma + lenda.ects;
    }, 0);

    if (ects === 0) {
      return null;
    }

    return meNote.reduce(function (shuma, lenda) {
      return shuma + lenda.nota * lenda.ects;
    }, 0) / ects;
  }

  function nisLlogaritesin() {
    var forma = zgjidh("#forma-llogaritesit");
    if (!forma) {
      return;
    }

    var mbajtesi = zgjidh("#llogaritesi-rreshtat");
    var butoniShto = zgjidh("#shto-lende");
    var butoniPastro = zgjidh("#pastro-llogaritesin");
    var listaGabimeve = zgjidh("#llogaritesi-gabimet");
    var kutiaRezultatit = zgjidh("#llogaritesi-rezultati");
    var vleraMesatares = zgjidh("#rezultati-mesatarja");
    var detajetRezultatit = zgjidh("#rezultati-detajet");
    var numeruesiRreshtave = zgjidhTeGjitha("[data-rreshti]", mbajtesi).length;

    function krijoFushe(identifikuesi, etiketa, vendmbajtesi, shenja) {
      var mbeshtjellesi = document.createElement("div");
      mbeshtjellesi.className = "field";

      var etiketaFushes = document.createElement("label");
      etiketaFushes.setAttribute("for", identifikuesi);
      etiketaFushes.textContent = etiketa;

      var fusha = document.createElement("input");
      fusha.type = "text";
      fusha.id = identifikuesi;
      fusha.name = identifikuesi;
      fusha.placeholder = vendmbajtesi;
      fusha.setAttribute("inputmode", "numeric");
      fusha.setAttribute("autocomplete", "off");
      fusha.setAttribute(shenja, "");

      mbeshtjellesi.appendChild(etiketaFushes);
      mbeshtjellesi.appendChild(fusha);

      return mbeshtjellesi;
    }

    function shtoRresht() {
      numeruesiRreshtave += 1;
      var numri = numeruesiRreshtave;

      var rreshti = document.createElement("div");
      rreshti.className = "rreshti";
      rreshti.setAttribute("data-rreshti", "");

      rreshti.appendChild(krijoFushe("nota-" + numri, "Nota e lëndës " + numri + " (6–10)", "p.sh. 9", "data-nota"));
      rreshti.appendChild(krijoFushe("ects-" + numri, "ECTS e lëndës " + numri, "p.sh. 6", "data-ects"));

      var veprimi = document.createElement("div");
      veprimi.className = "rreshti-veprimi";

      var butoniHiq = document.createElement("button");
      butoniHiq.type = "button";
      butoniHiq.className = "btn btn-quiet";
      butoniHiq.textContent = "Hiq lëndën " + numri;
      butoniHiq.setAttribute("data-hiq", "");

      veprimi.appendChild(butoniHiq);
      rreshti.appendChild(veprimi);
      mbajtesi.appendChild(rreshti);

      zgjidh("[data-nota]", rreshti).focus();
    }

    function lexoLendet() {
      var rreshtat = zgjidhTeGjitha("[data-rreshti]", mbajtesi);
      var lendet = [];
      var gabimet = [];

      rreshtat.forEach(function (rreshti, indeksi) {
        var nr = indeksi + 1;
        var tekstiNotes = zgjidh("[data-nota]", rreshti).value.trim();
        var tekstiEcts = zgjidh("[data-ects]", rreshti).value.trim();

        if (tekstiNotes === "" && tekstiEcts === "") {
          return;
        }

        var nota = Number(tekstiNotes);
        var ects = Number(tekstiEcts);
        var rreshtiGabim = false;

        if (tekstiNotes === "") {
          gabimet.push("Rreshti " + nr + ": shkruani notën, numër i plotë prej 6 deri 10.");
          rreshtiGabim = true;
        } else if (!eshteNoteValide(nota)) {
          gabimet.push("Rreshti " + nr + ": nota “" + tekstiNotes + "” nuk pranohet. Lejohen vetëm numrat e plotë 6, 7, 8, 9 dhe 10.");
          rreshtiGabim = true;
        }

        if (tekstiEcts === "") {
          gabimet.push("Rreshti " + nr + ": shkruani kreditet ECTS.");
          rreshtiGabim = true;
        } else if (!Number.isFinite(ects) || ects <= 0) {
          gabimet.push("Rreshti " + nr + ": ECTS “" + tekstiEcts + "” nuk është numër pozitiv.");
          rreshtiGabim = true;
        }

        if (!rreshtiGabim) {
          lendet.push({ nota: nota, ects: ects });
        }
      });

      return { lendet: lendet, gabimet: gabimet };
    }

    function shfaqGabimet(gabimet) {
      listaGabimeve.textContent = "";

      gabimet.forEach(function (gabimi) {
        var rreshti = document.createElement("li");
        rreshti.textContent = gabimi;
        listaGabimeve.appendChild(rreshti);
      });

      listaGabimeve.hidden = gabimet.length === 0;
    }

    function llogarit() {
      var lexuar = lexoLendet();

      if (lexuar.gabimet.length > 0) {
        kutiaRezultatit.hidden = true;
        shfaqGabimet(lexuar.gabimet);
        return;
      }

      var mesatarja = mesatarjaPeshuar(lexuar.lendet);

      if (mesatarja === null) {
        kutiaRezultatit.hidden = true;
        shfaqGabimet(["Plotësoni së paku një lëndë me notë dhe kredite ECTS."]);
        return;
      }

      var totaliEcts = lexuar.lendet.reduce(function (shuma, lenda) {
        return shuma + lenda.ects;
      }, 0);

      shfaqGabimet([]);
      vleraMesatares.textContent = mesatarja.toFixed(2);
      detajetRezultatit.textContent = "Llogaritur nga " + lexuar.lendet.length + " lëndë me gjithsej " + totaliEcts + " kredite ECTS.";
      kutiaRezultatit.hidden = false;
    }

    forma.addEventListener("submit", function (ngjarja) {
      ngjarja.preventDefault();
      llogarit();
    });

    butoniShto.addEventListener("click", shtoRresht);

    butoniPastro.addEventListener("click", function () {
      zgjidhTeGjitha("[data-nota], [data-ects]", mbajtesi).forEach(function (fusha) {
        fusha.value = "";
      });

      shfaqGabimet([]);
      kutiaRezultatit.hidden = true;
    });

    mbajtesi.addEventListener("click", function (ngjarja) {
      var butoni = ngjarja.target.closest("[data-hiq]");
      if (!butoni) {
        return;
      }

      var rreshtat = zgjidhTeGjitha("[data-rreshti]", mbajtesi);
      if (rreshtat.length <= 1) {
        shfaqGabimet(["Duhet të mbetet së paku një rresht për llogaritjen."]);
        return;
      }

      butoni.closest("[data-rreshti]").remove();
    });
  }

  nisKatalogun();
  nisFormularin();
  nisLlogaritesin();
})();
