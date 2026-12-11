/* ============================================================
   SPARDHA 2027 — Teams page
   Team filtering, hover spotlight, fee calculator and form
   validation with dynamic card creation.
   ============================================================ */

(function initTeamsPage() {
  var grid = document.getElementById("teamGrid");
  if (!grid) return;

  var filters = document.getElementById("teamFilters");
  var searchInput = document.getElementById("teamSearch");
  var countLabel = document.getElementById("teamCount");
  var spotlight = document.getElementById("teamSpotlight");
  var form = document.getElementById("teamForm");
  var confirmation = document.getElementById("teamConfirmation");

  var activeSport = "All";
  var searchTerm = "";

  /* ---------- Populate sport dropdown and fee table ---------- */
  var sportSelect = document.getElementById("teamSport");
  var feeTableBody = document.getElementById("feeTableBody");

  SPARDHA.sports.forEach(function (sport) {
    var option = document.createElement("option");
    option.value = sport.name;
    option.textContent = sport.name;
    sportSelect.appendChild(option);

    if (feeTableBody) {
      var row = document.createElement("tr");
      row.innerHTML =
        '<td class="team-cell">' + escapeHtml(sport.name) + "</td>" +
        "<td>" + formatINR(sport.baseFee) + "</td>" +
        "<td>" + formatINR(sport.perPlayer) + " / player</td>" +
        "<td>" + sport.minPlayers + " – " + sport.maxPlayers + " players</td>" +
        "<td><strong>" + formatINR(sport.baseFee + sport.perPlayer * sport.maxPlayers) + "</strong></td>";
      feeTableBody.appendChild(row);
    }
  });

  /* ---------- Render team cards ---------- */
  function renderTeams() {
    var filtered = SPARDHA.teams.filter(function (team) {
      var matchesSport = activeSport === "All" || team.sport === activeSport;
      var haystack = (team.name + " " + team.college + " " + team.captain + " " + team.sport).toLowerCase();
      var matchesSearch = haystack.indexOf(searchTerm) !== -1;
      return matchesSport && matchesSearch;
    });

    grid.innerHTML = "";

    if (!filtered.length) {
      var empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML =
        "<strong>No teams found</strong>" +
        "Try a different sport or clear the search to see all 18 squads.";
      grid.appendChild(empty);
    } else {
      filtered.forEach(function (team) {
        var sport = getSport(team.sport);
        var card = document.createElement("article");
        card.className = "team-card";
        card.dataset.sport = team.sport;
        card.dataset.team = team.name;
        card.innerHTML =
          '<div class="team-banner">' +
            '<img src="' + sport.image + '" alt="" loading="lazy" />' +
            '<span class="team-sport">' + escapeHtml(team.sport) + "</span>" +
            '<span class="team-crest" style="--team-color:' + team.color + '">' + escapeHtml(team.abbr) + "</span>" +
          "</div>" +
          '<div class="team-body">' +
            "<h3>" + escapeHtml(team.name) + "</h3>" +
            '<p class="team-college">' + escapeHtml(team.college) + "</p>" +
            '<div class="team-meta">' +
              "<span>Captain <b>" + escapeHtml(team.captain) + "</b></span>" +
              "<span>Squad <b>" + team.players + " players</b></span>" +
              "<span>Team ID <b>" + escapeHtml(team.id) + "</b></span>" +
            "</div>" +
            '<div class="team-foot"><span>Registration fee</span><b>' + formatINR(teamFee(team)) + "</b></div>" +
          "</div>";
        grid.appendChild(card);
      });
    }

    if (countLabel) {
      countLabel.textContent =
        filtered.length + (filtered.length === 1 ? " team" : " teams") +
        (activeSport === "All" && !searchTerm ? " confirmed" : " matching your filter");
    }
  }

  /* ---------- Filters ---------- */
  if (filters) {
    filters.addEventListener("click", function (event) {
      var chip = event.target.closest(".chip");
      if (!chip) return;

      filters.querySelectorAll(".chip").forEach(function (button) {
        button.classList.remove("active");
      });
      chip.classList.add("active");
      activeSport = chip.dataset.sport;
      renderTeams();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchTerm = searchInput.value.trim().toLowerCase();
      renderTeams();
    });
  }

  /* ---------- Hover spotlight (JavaScript mouseover event) ---------- */
  grid.addEventListener("mouseover", function (event) {
    var card = event.target.closest(".team-card");
    if (!card || !spotlight) return;

    var team = getTeam(card.dataset.team);
    if (team) {
      spotlight.textContent =
        team.name + " · Captain " + team.captain + " · " + team.players + " players · " + team.college;
    }
  });

  grid.addEventListener("mouseout", function (event) {
    var card = event.target.closest(".team-card");
    if (!card || !spotlight) return;
    if (card.contains(event.relatedTarget)) return;
    spotlight.textContent = "Hover a team card to preview its captain and squad.";
  });

  /* ---------- Preselect sport from URL ---------- */
  var requestedSport = new URLSearchParams(window.location.search).get("sport");
  if (requestedSport && getSport(requestedSport)) {
    activeSport = requestedSport;
    if (filters) {
      filters.querySelectorAll(".chip").forEach(function (button) {
        button.classList.toggle("active", button.dataset.sport === requestedSport);
      });
    }
  }

  renderTeams();

  /* ---------- Fee calculator ---------- */
  var playerInput = document.getElementById("playerCount");
  var calcBase = document.getElementById("calcBase");
  var calcSquad = document.getElementById("calcSquad");
  var calcSquadLabel = document.getElementById("calcSquadLabel");
  var calcTotal = document.getElementById("calcTotal");

  function updateFee() {
    var sport = getSport(sportSelect.value);
    var players = parseInt(playerInput.value, 10);
    if (isNaN(players) || players < 0) players = 0;

    var base = sport ? sport.baseFee : 0;
    var perPlayer = sport ? sport.perPlayer : 0;
    var squadFee = perPlayer * players;

    calcBase.textContent = sport ? formatINR(base) : "Select a sport";
    calcSquadLabel.textContent = "Squad fee (" + players + " players × " + formatINR(perPlayer) + ")";
    calcSquad.textContent = formatINR(squadFee);
    calcTotal.textContent = formatINR(base + squadFee);
  }

  sportSelect.addEventListener("change", function () {
    var sport = getSport(sportSelect.value);

    if (sport) {
      playerInput.min = sport.minPlayers;
      playerInput.max = sport.maxPlayers;
      var current = parseInt(playerInput.value, 10);
      if (isNaN(current) || current < sport.minPlayers || current > sport.maxPlayers) {
        playerInput.value = sport.minPlayers;
      }
    } else {
      playerInput.min = 4;
      playerInput.max = 15;
    }

    updateFee();
  });

  playerInput.addEventListener("input", updateFee);
  updateFee();

  /* ---------- Validation ---------- */
  var emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  var mobilePattern = /^[6-9]\d{9}$/;
  var namePattern = /^[A-Za-z][A-Za-z .'-]{2,}$/;

  function validateField(id) {
    var input = document.getElementById(id);
    var value = input.value.trim();

    if (id === "teamName") {
      if (!value) return "Team name is required.";
      if (value.length < 3) return "Team name must be at least 3 characters.";
      if (value.length > 40) return "Team name cannot exceed 40 characters.";
      if (!/^[A-Za-z0-9]/.test(value)) return "Team name must start with a letter or number.";
    }

    if (id === "teamSport" && !getSport(value)) {
      return "Please select a sport.";
    }

    if (id === "teamCollege") {
      if (!value) return "College name is required.";
      if (value.length < 3) return "College name must be at least 3 characters.";
    }

    if (id === "captainName") {
      if (!value) return "Captain's name is required.";
      if (!namePattern.test(value)) return "Use letters, spaces, apostrophes or hyphens only.";
    }

    if (id === "captainEmail") {
      if (!value) return "Email address is required.";
      if (!emailPattern.test(value)) return "Enter a valid email such as captain@college.edu.in.";
    }

    if (id === "captainMobile") {
      if (!value) return "Mobile number is required.";
      if (!mobilePattern.test(value)) return "Enter a 10-digit Indian mobile number starting with 6–9.";
    }

    if (id === "playerCount") {
      if (!value) return "Number of players is required.";
      var players = Number(value);
      var sport = getSport(sportSelect.value);
      var min = sport ? sport.minPlayers : 4;
      var max = sport ? sport.maxPlayers : 15;
      if (!Number.isInteger(players)) return "Enter a whole number of players.";
      if (players < min || players > max) {
        return "Squad size for " + (sport ? sport.name : "this sport") + " must be between " + min + " and " + max + ".";
      }
    }

    return "";
  }

  ["teamName", "teamSport", "teamCollege", "captainName", "captainEmail", "captainMobile", "playerCount"].forEach(function (id) {
    var input = document.getElementById(id);
    if (!input) return;

    input.addEventListener("blur", function () {
      if (input.value.trim() !== "") {
        setFieldError(input, validateField(id));
      }
    });

    input.addEventListener("input", function () {
      setFieldError(input, "");
    });

    input.addEventListener("change", function () {
      setFieldError(input, "");
    });
  });

  function validateTerms() {
    var terms = document.getElementById("teamTerms");
    var error = document.getElementById("teamTermsError");
    if (terms.checked) {
      error.textContent = "";
      error.style.display = "none";
      return true;
    }
    error.textContent = "Please accept the tournament rules and code of conduct.";
    error.style.display = "block";
    return false;
  }

  document.getElementById("teamTerms").addEventListener("change", function () {
    if (this.checked) {
      document.getElementById("teamTermsError").textContent = "";
      document.getElementById("teamTermsError").style.display = "none";
    }
  });

  /* ---------- Submit ---------- */
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var fields = ["teamName", "teamSport", "teamCollege", "captainName", "captainEmail", "captainMobile", "playerCount"];
    var firstInvalid = null;

    fields.forEach(function (id) {
      var input = document.getElementById(id);
      var message = validateField(id);
      setFieldError(input, message);
      if (message && !firstInvalid) firstInvalid = input;
    });

    var termsOk = validateTerms();
    if (firstInvalid) {
      firstInvalid.focus();
      showToast("Please correct the highlighted fields.", "error");
      return;
    }
    if (!termsOk) {
      showToast("Accept the tournament rules to continue.", "error");
      return;
    }

    var sport = getSport(sportSelect.value);
    var players = Number(playerInput.value);
    var name = document.getElementById("teamName").value.trim();
    var college = document.getElementById("teamCollege").value.trim();
    var captain = document.getElementById("captainName").value.trim();

    var duplicate = SPARDHA.teams.some(function (team) {
      return team.name.toLowerCase() === name.toLowerCase() && team.sport === sport.name;
    });
    if (duplicate) {
      setFieldError(document.getElementById("teamName"), "A team with this name already exists in " + sport.name + ".");
      document.getElementById("teamName").focus();
      showToast("That team name is already registered for this sport.", "error");
      return;
    }

    var initials = name
      .split(/\s+/)
      .filter(function (word) {
        return word.length > 0;
      })
      .map(function (word) {
        return word[0].toUpperCase();
      })
      .join("")
      .slice(0, 3);

    var palette = ["#d4ff3f", "#5ec8ff", "#ffb03a", "#ff5d6c", "#a78bfa", "#34d399"];
    var team = {
      id: nextId("T", SPARDHA.teams),
      name: name,
      abbr: initials,
      sport: sport.name,
      college: college,
      captain: captain,
      email: document.getElementById("captainEmail").value.trim(),
      mobile: document.getElementById("captainMobile").value.trim(),
      players: players,
      color: palette[SPARDHA.teams.length % palette.length],
      seed: 0
    };

    SPARDHA.teams.push(team);
    activeSport = sport.name;
    searchTerm = "";
    if (searchInput) searchInput.value = "";
    if (filters) {
      filters.querySelectorAll(".chip").forEach(function (button) {
        button.classList.toggle("active", button.dataset.sport === sport.name);
      });
    }
    renderTeams();

    confirmation.innerHTML =
      "<h4>Registration received</h4>" +
      "<p><b>" + escapeHtml(team.name) + "</b> is now registered for <b>" + escapeHtml(sport.name) +
      "</b> with <b>" + players + " players</b>. Your team ID is <b>" + team.id + "</b>.</p>" +
      "<p>Total payable: <b>" + formatINR(teamFee(team)) + "</b>. A confirmation has been sent to <b>" +
      escapeHtml(team.email) + "</b>. Add your squad on the Players page.</p>";
    confirmation.classList.add("show");
    confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });

    form.reset();
    clearFormErrors(form);
    document.getElementById("teamTermsError").textContent = "";
    document.getElementById("teamTermsError").style.display = "none";
    playerInput.min = 4;
    playerInput.max = 15;
    playerInput.value = 11;
    updateFee();

    showToast("<b>Team registered!</b> " + escapeHtml(team.name) + " · ID " + team.id, "success");
  });

  form.addEventListener("reset", function () {
    setTimeout(function () {
      clearFormErrors(form);
      document.getElementById("teamTermsError").textContent = "";
      document.getElementById("teamTermsError").style.display = "none";
      playerInput.min = 4;
      playerInput.max = 15;
      playerInput.value = 11;
      updateFee();
    }, 0);
  });

  var resetButton = form.querySelector('button[type="reset"]');
  if (resetButton) {
    resetButton.addEventListener("click", function () {
      confirmation.classList.remove("show");
    });
  }
})();
