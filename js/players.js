/* ============================================================
   SPARDHA 2027 — Players page
   Grouped player table (rowspan), dependent dropdowns,
   live eligibility checks and player registration.
   ============================================================ */

(function initPlayersPage() {
  var tableBody = document.getElementById("playerTableBody");
  if (!tableBody) return;

  var POSITIONS = {
    Cricket: ["Batter", "Bowler", "All-rounder", "Wicket-keeper"],
    Football: ["Goalkeeper", "Defender", "Midfielder", "Forward", "Winger"],
    Basketball: ["Point Guard", "Shooting Guard", "Small Forward", "Power Forward", "Center"],
    Badminton: ["Singles", "Doubles", "Mixed Doubles"],
    Volleyball: ["Setter", "Libero", "Spiker", "Blocker"],
    Athletics: ["Sprinter", "Hurdler", "Long Jump", "High Jump", "Thrower", "Relay"]
  };

  var sportChips = document.getElementById("playerSportChips");
  var teamFilter = document.getElementById("playerTeamFilter");
  var searchInput = document.getElementById("playerSearch");
  var countLabel = document.getElementById("playerCount");
  var spotlight = document.getElementById("playerSpotlight");

  var activeSport = "All";
  var activeTeam = "All";
  var searchTerm = "";

  /* ---------- Directory filters ---------- */
  function rebuildTeamFilter() {
    var selected = activeTeam;
    teamFilter.innerHTML = '<option value="All">All teams</option>';

    SPARDHA.teams
      .filter(function (team) {
        return activeSport === "All" || team.sport === activeSport;
      })
      .forEach(function (team) {
        var option = document.createElement("option");
        option.value = team.name;
        option.textContent = team.name;
        teamFilter.appendChild(option);
      });

    var exists = Array.from(teamFilter.options).some(function (option) {
      return option.value === selected;
    });
    teamFilter.value = exists ? selected : "All";
    activeTeam = teamFilter.value;
  }

  function renderPlayers() {
    var filtered = SPARDHA.players.filter(function (player) {
      var matchesSport = activeSport === "All" || player.sport === activeSport;
      var matchesTeam = activeTeam === "All" || player.team === activeTeam;
      var haystack = (player.name + " " + player.team + " " + player.position + " " + player.jersey).toLowerCase();
      var matchesSearch = haystack.indexOf(searchTerm) !== -1;
      return matchesSport && matchesTeam && matchesSearch;
    });

    tableBody.innerHTML = "";

    if (!filtered.length) {
      var emptyRow = document.createElement("tr");
      emptyRow.innerHTML =
        '<td colspan="7" style="padding:0; border:0;">' +
          '<div class="empty-state" style="border:0; border-radius:0;">' +
            "<strong>No players found</strong>" +
            "Try another sport, team or search term." +
          "</div>" +
        "</td>";
      tableBody.appendChild(emptyRow);
    } else {
      SPARDHA.teams.forEach(function (team) {
        var squad = filtered.filter(function (player) {
          return player.team === team.name;
        });
        if (!squad.length) return;

        squad.forEach(function (player, index) {
          var row = document.createElement("tr");

          if (index === 0) {
            row.innerHTML =
              '<td rowspan="' + squad.length + '" class="team-cell">' +
                escapeHtml(team.name) +
                '<br /><span style="display:block; margin-top:3px; color:var(--muted); font-size:0.68rem; font-weight:500; letter-spacing:0.06em;">' +
                escapeHtml(team.abbr) + " · " + escapeHtml(team.college) +
                "</span></td>";
          }

          row.insertAdjacentHTML(
            "beforeend",
            "<td><strong>" + escapeHtml(player.name) + "</strong></td>" +
            '<td class="center">#' + player.jersey + "</td>" +
            "<td>" + escapeHtml(player.position) + "</td>" +
            '<td class="center">' + player.age + "</td>" +
            '<td><span style="display:block; font-size:0.75rem;">' + escapeHtml(player.email) + "</span>" +
            '<span style="display:block; font-size:0.72rem; color:var(--muted);">' + escapeHtml(player.mobile) + "</span></td>" +
            '<td><span class="badge badge-sport">' + escapeHtml(player.sport) + "</span></td>"
          );

          tableBody.appendChild(row);
        });
      });
    }

    if (countLabel) {
      countLabel.textContent =
        filtered.length + (filtered.length === 1 ? " player" : " players") +
        (activeSport === "All" && activeTeam === "All" && !searchTerm ? " registered" : " matching your filters");
    }
  }

  sportChips.addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;

    sportChips.querySelectorAll(".chip").forEach(function (button) {
      button.classList.remove("active");
    });
    chip.classList.add("active");
    activeSport = chip.dataset.sport;
    activeTeam = "All";
    rebuildTeamFilter();
    renderPlayers();
  });

  teamFilter.addEventListener("change", function () {
    activeTeam = teamFilter.value;
    renderPlayers();
  });

  searchInput.addEventListener("input", function () {
    searchTerm = searchInput.value.trim().toLowerCase();
    renderPlayers();
  });

  rebuildTeamFilter();
  renderPlayers();

  /* ---------- Star player spotlight (mouseover / focus events) ---------- */
  var starGrid = document.querySelector(".player-grid");

  function describePlayer(name) {
    var player = SPARDHA.players.find(function (item) {
      return item.name === name;
    });
    if (!player) return "Hover or focus a player card to see their scouting note.";
    return (
      player.name + " · #" + player.jersey + " · " + player.position +
      " · " + player.team + " (" + player.sport + ") · Age " + player.age
    );
  }

  if (starGrid && spotlight) {
    starGrid.addEventListener("mouseover", function (event) {
      var card = event.target.closest(".player-card");
      if (card) spotlight.textContent = describePlayer(card.dataset.player);
    });

    starGrid.addEventListener("mouseout", function (event) {
      var card = event.target.closest(".player-card");
      if (!card || card.contains(event.relatedTarget)) return;
      spotlight.textContent = "Hover or focus a player card to see their scouting note.";
    });

    starGrid.addEventListener("focusin", function (event) {
      var card = event.target.closest(".player-card");
      if (card) spotlight.textContent = describePlayer(card.dataset.player);
    });

    starGrid.addEventListener("focusout", function () {
      spotlight.textContent = "Hover or focus a player card to see their scouting note.";
    });
  }

  /* ---------- Registration form ---------- */
  var form = document.getElementById("playerForm");
  var sportSelect = document.getElementById("playerSport");
  var teamSelect = document.getElementById("playerTeam");
  var positionSelect = document.getElementById("playerPosition");
  var jerseyInput = document.getElementById("playerJersey");
  var ageInput = document.getElementById("playerAge");
  var confirmation = document.getElementById("playerConfirmation");

  SPARDHA.sports.forEach(function (sport) {
    var option = document.createElement("option");
    option.value = sport.name;
    option.textContent = sport.name;
    sportSelect.appendChild(option);
  });

  function fillTeamOptions(sportName) {
    var previous = teamSelect.value;
    teamSelect.innerHTML = "";

    if (!sportName) {
      teamSelect.innerHTML = '<option value="">Select a sport first</option>';
      return;
    }

    var placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select a team";
    teamSelect.appendChild(placeholder);

    SPARDHA.teams
      .filter(function (team) {
        return team.sport === sportName;
      })
      .forEach(function (team) {
        var option = document.createElement("option");
        option.value = team.name;
        option.textContent = team.name + " (" + team.players + " players)";
        teamSelect.appendChild(option);
      });

    if (Array.from(teamSelect.options).some(function (option) { return option.value === previous; })) {
      teamSelect.value = previous;
    }
  }

  function fillPositionOptions(sportName) {
    positionSelect.innerHTML = "";

    if (!sportName || !POSITIONS[sportName]) {
      positionSelect.innerHTML = '<option value="">Select a sport first</option>';
      return;
    }

    var placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select position / event";
    positionSelect.appendChild(placeholder);

    POSITIONS[sportName].forEach(function (position) {
      var option = document.createElement("option");
      option.value = position;
      option.textContent = position;
      positionSelect.appendChild(option);
    });
  }

  sportSelect.addEventListener("change", function () {
    fillTeamOptions(sportSelect.value);
    fillPositionOptions(sportSelect.value);
    setFieldError(teamSelect, "");
    setFieldError(positionSelect, "");
    checkEligibility();
  });

  teamSelect.addEventListener("change", function () {
    checkEligibility();
  });

  jerseyInput.addEventListener("input", checkEligibility);
  ageInput.addEventListener("input", checkEligibility);

  /* ---------- Eligibility engine ---------- */
  var eligAge = document.getElementById("eligAge");
  var eligJersey = document.getElementById("eligJersey");
  var eligTeam = document.getElementById("eligTeam");
  var eligRoster = document.getElementById("eligRoster");
  var verdict = document.getElementById("eligVerdict");

  function setElig(item, state, text) {
    if (!item) return;
    item.className = state;
    var icon = item.querySelector(".icon");
    var label = item.lastElementChild;
    icon.textContent = state === "ok" ? "✓" : state === "bad" ? "✕" : "?";
    if (label) label.textContent = text;
  }

  function jerseyOwner(teamName, jersey) {
    return SPARDHA.players.find(function (player) {
      return player.team === teamName && Number(player.jersey) === Number(jersey);
    });
  }

  function checkEligibility() {
    var sport = getSport(sportSelect.value);
    var teamName = teamSelect.value;
    var team = teamName ? getTeam(teamName) : null;
    var age = parseInt(ageInput.value, 10);
    var jersey = parseInt(jerseyInput.value, 10);

    var ageState = "wait";
    if (!isNaN(age)) ageState = age >= 16 && age <= 25 ? "ok" : "bad";
    setElig(
      eligAge,
      ageState,
      ageState === "ok"
        ? "Age " + age + " is within the 16–25 eligibility window."
        : ageState === "bad"
          ? "Age " + age + " is outside the 16–25 window."
          : "Age must be between 16 and 25."
    );

    var jerseyState = "wait";
    var jerseyText = "Jersey number must be 1–99 and unused in the selected team.";
    if (!isNaN(jersey)) {
      if (jersey < 1 || jersey > 99) {
        jerseyState = "bad";
        jerseyText = "Jersey number must be between 1 and 99.";
      } else if (team && jerseyOwner(team.name, jersey)) {
        jerseyState = "bad";
        jerseyText = "Jersey #" + jersey + " is already taken by " + jerseyOwner(team.name, jersey).name + ".";
      } else {
        jerseyState = "ok";
        jerseyText = team
          ? "Jersey #" + jersey + " is available for " + team.name + "."
          : "Jersey #" + jersey + " is valid. Select a team to confirm availability.";
      }
    }
    setElig(eligJersey, jerseyState, jerseyText);

    var teamState = "wait";
    var teamText = "Select a sport and a matching team.";
    if (sport && team) {
      if (team.sport !== sport.name) {
        teamState = "bad";
        teamText = team.name + " plays " + team.sport + ", not " + sport.name + ".";
      } else {
        teamState = "ok";
        teamText = team.name + " is registered for " + sport.name + ".";
      }
    } else if (sport) {
      teamText = "Select a " + sport.name + " team.";
    }
    setElig(eligTeam, teamState, teamText);

    var rosterState = "wait";
    var rosterText = "Team roster must have an open slot.";
    if (sport && team) {
      if (team.players >= sport.maxPlayers) {
        rosterState = "bad";
        rosterText = team.name + " is full (" + team.players + "/" + sport.maxPlayers + " players).";
      } else {
        rosterState = "ok";
        rosterText = team.name + " has " + (sport.maxPlayers - team.players) + " open slot(s) — " + team.players + "/" + sport.maxPlayers + " filled.";
      }
    }
    setElig(eligRoster, rosterState, rosterText);

    var states = [ageState, jerseyState, teamState, rosterState];
    if (states.indexOf("bad") !== -1) {
      verdict.className = "elig-verdict bad";
      verdict.textContent = "Not eligible — fix the highlighted checks before submitting.";
    } else if (states.indexOf("wait") !== -1) {
      verdict.className = "elig-verdict wait";
      verdict.textContent = "Complete the form to check eligibility.";
    } else {
      verdict.className = "elig-verdict ok";
      verdict.textContent = "Eligible to register for " + sport.name + " with " + team.name + ".";
    }
  }

  checkEligibility();

  /* ---------- Validation ---------- */
  var emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  var mobilePattern = /^[6-9]\d{9}$/;
  var namePattern = /^[A-Za-z][A-Za-z .'-]{2,}$/;

  function validateField(id) {
    var input = document.getElementById(id);
    var value = input.value.trim();

    if (id === "playerName") {
      if (!value) return "Player name is required.";
      if (!namePattern.test(value)) return "Use letters, spaces, apostrophes or hyphens only.";
      var sport = sportSelect.value;
      var duplicate = SPARDHA.players.some(function (player) {
        return player.name.toLowerCase() === value.toLowerCase() && player.sport === sport;
      });
      if (duplicate) return "This player is already registered in " + sport + ".";
    }

    if (id === "playerEmail") {
      if (!value) return "Email address is required.";
      if (!emailPattern.test(value)) return "Enter a valid email such as player@college.edu.in.";
    }

    if (id === "playerMobile") {
      if (!value) return "Mobile number is required.";
      if (!mobilePattern.test(value)) return "Enter a 10-digit Indian mobile number starting with 6–9.";
    }

    if (id === "playerJersey") {
      if (!value) return "Jersey number is required.";
      var jersey = Number(value);
      if (!Number.isInteger(jersey) || jersey < 1 || jersey > 99) return "Jersey number must be a whole number from 1 to 99.";
      if (teamSelect.value) {
        var owner = jerseyOwner(teamSelect.value, jersey);
        if (owner) return "Jersey #" + jersey + " is already used by " + owner.name + ".";
      }
    }

    if (id === "playerSport" && !getSport(value)) {
      return "Please select a sport.";
    }

    if (id === "playerTeam") {
      if (!value) return "Please select a team.";
      var selectedTeam = getTeam(value);
      var selectedSport = getSport(sportSelect.value);
      if (!selectedSport || !selectedTeam || selectedTeam.sport !== selectedSport.name) {
        return "The selected team does not match the chosen sport.";
      }
    }

    if (id === "playerPosition" && !value) {
      return "Please select a position or event.";
    }

    if (id === "playerAge") {
      if (!value) return "Age is required.";
      var age = Number(value);
      if (!Number.isInteger(age) || age < 16 || age > 25) return "Age must be a whole number between 16 and 25.";
    }

    return "";
  }

  ["playerName", "playerEmail", "playerMobile", "playerJersey", "playerSport", "playerTeam", "playerPosition", "playerAge"].forEach(function (id) {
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
    var terms = document.getElementById("playerTerms");
    var error = document.getElementById("playerTermsError");
    if (terms.checked) {
      error.textContent = "";
      error.style.display = "none";
      return true;
    }
    error.textContent = "Please confirm the player eligibility declaration.";
    error.style.display = "block";
    return false;
  }

  document.getElementById("playerTerms").addEventListener("change", function () {
    if (this.checked) {
      document.getElementById("playerTermsError").textContent = "";
      document.getElementById("playerTermsError").style.display = "none";
    }
  });

  /* ---------- Submit ---------- */
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var fields = ["playerName", "playerEmail", "playerMobile", "playerJersey", "playerSport", "playerTeam", "playerPosition", "playerAge"];
    var firstInvalid = null;

    fields.forEach(function (id) {
      var input = document.getElementById(id);
      var message = validateField(id);
      setFieldError(input, message);
      if (message && !firstInvalid) firstInvalid = input;
    });

    var termsOk = validateTerms();

    var sport = getSport(sportSelect.value);
    var team = getTeam(teamSelect.value);
    if (sport && team && team.players >= sport.maxPlayers) {
      setFieldError(teamSelect, team.name + " is full. Choose another team.");
      if (!firstInvalid) firstInvalid = teamSelect;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      showToast("Please correct the highlighted fields.", "error");
      return;
    }
    if (!termsOk) {
      showToast("Confirm the player declaration to continue.", "error");
      return;
    }

    var player = {
      id: nextId("P", SPARDHA.players),
      name: document.getElementById("playerName").value.trim(),
      jersey: Number(jerseyInput.value),
      position: positionSelect.value,
      team: team.name,
      sport: sport.name,
      age: Number(ageInput.value),
      email: document.getElementById("playerEmail").value.trim(),
      mobile: document.getElementById("playerMobile").value.trim()
    };

    SPARDHA.players.push(player);
    team.players += 1;

    activeSport = player.sport;
    activeTeam = "All";
    searchTerm = "";
    searchInput.value = "";
    sportChips.querySelectorAll(".chip").forEach(function (button) {
      button.classList.toggle("active", button.dataset.sport === player.sport);
    });
    rebuildTeamFilter();
    renderPlayers();

    confirmation.innerHTML =
      "<h4>Player registered</h4>" +
      "<p><b>" + escapeHtml(player.name) + "</b> (#" + player.jersey + ", " + escapeHtml(player.position) +
      ") has joined <b>" + escapeHtml(player.team) + "</b> for <b>" + escapeHtml(player.sport) +
      "</b>. Player ID: <b>" + player.id + "</b>.</p>" +
      "<p>The updated squad now has <b>" + team.players + "</b> players. A confirmation has been sent to <b>" +
      escapeHtml(player.email) + "</b>.</p>";
    confirmation.classList.add("show");
    confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });

    form.reset();
    clearFormErrors(form);
    document.getElementById("playerTermsError").textContent = "";
    document.getElementById("playerTermsError").style.display = "none";
    fillTeamOptions("");
    fillPositionOptions("");
    checkEligibility();

    showToast("<b>Player added!</b> " + escapeHtml(player.name) + " · " + escapeHtml(player.team), "success");
  });

  form.addEventListener("reset", function () {
    setTimeout(function () {
      clearFormErrors(form);
      document.getElementById("playerTermsError").textContent = "";
      document.getElementById("playerTermsError").style.display = "none";
      fillTeamOptions("");
      fillPositionOptions("");
      checkEligibility();
    }, 0);
  });

  var resetButton = form.querySelector('button[type="reset"]');
  if (resetButton) {
    resetButton.addEventListener("click", function () {
      confirmation.classList.remove("show");
    });
  }
})();
