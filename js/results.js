/* ============================================================
   SPARDHA 2027 — Results & rankings
   Points table calculation, result cards and a publish-result
   form that updates both dynamically.
   ============================================================ */

(function initResultsPage() {
  var standingsBody = document.getElementById("standingsBody");
  if (!standingsBody) return;

  var standingsTabs = document.getElementById("standingsSportTabs");
  var standingsCaption = document.getElementById("standingsCaption");
  var standingsLeader = document.getElementById("standingsLeader");
  var resultList = document.getElementById("resultList");
  var resultFilters = document.getElementById("resultFilters");
  var resultCount = document.getElementById("resultCount");

  var standingsSport = "Cricket";
  var resultsSport = "All";

  /* ---------- Standings calculation ---------- */
  function computeStandings(sportName) {
    var table = SPARDHA.teams
      .filter(function (team) {
        return team.sport === sportName;
      })
      .map(function (team) {
        return {
          team: team.name,
          played: 0,
          won: 0,
          drawn: 0,
          lost: 0,
          pf: 0,
          pa: 0,
          diff: 0,
          points: 0
        };
      });

    SPARDHA.results
      .filter(function (result) {
        return result.sport === sportName;
      })
      .forEach(function (result) {
        var sideA = table.find(function (row) {
          return row.team === result.teamA;
        });
        var sideB = table.find(function (row) {
          return row.team === result.teamB;
        });
        if (!sideA || !sideB) return;

        sideA.played += 1;
        sideB.played += 1;
        sideA.pf += Number(result.scoreA);
        sideA.pa += Number(result.scoreB);
        sideB.pf += Number(result.scoreB);
        sideB.pa += Number(result.scoreA);

        if (Number(result.scoreA) > Number(result.scoreB)) {
          sideA.won += 1;
          sideA.points += 3;
          sideB.lost += 1;
        } else if (Number(result.scoreA) < Number(result.scoreB)) {
          sideB.won += 1;
          sideB.points += 3;
          sideA.lost += 1;
        } else {
          sideA.drawn += 1;
          sideB.drawn += 1;
          sideA.points += 1;
          sideB.points += 1;
        }
      });

    table.forEach(function (row) {
      row.diff = row.pf - row.pa;
    });

    table.sort(function (a, b) {
      return (
        b.points - a.points ||
        b.won - a.won ||
        b.diff - a.diff ||
        a.team.localeCompare(b.team)
      );
    });

    return table;
  }

  function renderStandings(sportName) {
    standingsSport = sportName;
    var rows = computeStandings(sportName);

    standingsBody.innerHTML = rows
      .map(function (row, index) {
        var medalClass = index === 0 ? "gold" : index === 1 ? "silver" : index === 2 ? "bronze" : "";
        var diffClass = row.diff > 0 ? "diff-pos" : row.diff < 0 ? "diff-neg" : "";
        var diffText = (row.diff > 0 ? "+" : "") + row.diff;

        return (
          '<tr class="' + (index < 3 ? "top-" + (index + 1) : "") + '">' +
            "<td><span class=\"medal " + medalClass + "\">" + (index + 1) + "</span></td>" +
            '<td class="team-cell">' + escapeHtml(row.team) + "</td>" +
            '<td class="center">' + row.played + "</td>" +
            '<td class="center">' + row.won + "</td>" +
            '<td class="center">' + row.drawn + "</td>" +
            '<td class="center">' + row.lost + "</td>" +
            '<td class="center">' + row.pf + "</td>" +
            '<td class="center">' + row.pa + "</td>" +
            '<td class="center ' + diffClass + '">' + diffText + "</td>" +
            '<td class="center pts">' + row.points + "</td>" +
          "</tr>"
        );
      })
      .join("");

    if (standingsCaption) {
      standingsCaption.textContent = sportName + " — league points table";
    }

    if (standingsLeader) {
      var leader = rows[0];
      if (leader && leader.points > 0) {
        standingsLeader.textContent =
          leader.team + " lead " + sportName + " with " + leader.points + " points from " +
          leader.played + " match" + (leader.played === 1 ? "" : "es") + " (" +
          leader.won + "W, " + leader.drawn + "D, " + leader.lost + "L).";
      } else {
        standingsLeader.textContent = "No matches have been completed in " + sportName + " yet.";
      }
    }

    standingsTabs.querySelectorAll(".chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.dataset.sport === sportName);
    });
  }

  standingsTabs.addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;
    renderStandings(chip.dataset.sport);
  });

  /* ---------- Result cards ---------- */
  function renderResults(sportName) {
    var filtered = SPARDHA.results
      .filter(function (result) {
        return sportName === "All" || result.sport === sportName;
      })
      .slice()
      .reverse();

    resultList.innerHTML = "";

    if (!filtered.length) {
      var empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = "<strong>No results yet</strong>Publish a result to get started.";
      resultList.appendChild(empty);
    } else {
      filtered.forEach(function (result) {
        var aWon = Number(result.scoreA) > Number(result.scoreB);
        var bWon = Number(result.scoreB) > Number(result.scoreA);
        var draw = Number(result.scoreA) === Number(result.scoreB);

        var card = document.createElement("article");
        card.className = "result-card";
        card.title = result.detail;
        card.innerHTML =
          '<div class="result-meta">' +
            '<span class="sport">' + escapeHtml(result.sport) + "</span>" +
            "<time>" + escapeHtml(result.date) + "</time>" +
          "</div>" +
          '<div class="result-teams">' +
            '<span class="side ' + (aWon ? "win" : bWon ? "lose" : "") + '">' +
              "<span>" + escapeHtml(result.teamA) + "</span>" +
              '<span class="score">' + result.scoreA + "</span>" +
            "</span>" +
            '<span class="vs">vs</span>' +
            '<span class="side ' + (bWon ? "win" : aWon ? "lose" : "") + '">' +
              "<span>" + escapeHtml(result.teamB) + "</span>" +
              '<span class="score">' + result.scoreB + "</span>" +
            "</span>" +
          "</div>" +
          '<div class="result-round">' + escapeHtml(result.round) +
            '<br /><span class="muted" style="font-size:0.66rem;">' + escapeHtml(result.venue) + "</span>" +
            (draw ? '<br /><span class="badge badge-sport" style="margin-top:5px;">Draw</span>' : "") +
          "</div>";
        resultList.appendChild(card);
      });
    }

    if (resultCount) {
      resultCount.textContent =
        filtered.length + (filtered.length === 1 ? " result" : " results") +
        (sportName === "All" ? "" : " in " + sportName);
    }
  }

  resultFilters.addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;

    resultFilters.querySelectorAll(".chip").forEach(function (button) {
      button.classList.remove("active");
    });
    chip.classList.add("active");
    resultsSport = chip.dataset.sport;
    renderResults(resultsSport);
  });

  /* ---------- Publish result form ---------- */
  var form = document.getElementById("resultForm");
  var sportSelect = document.getElementById("resultSport");
  var teamASelect = document.getElementById("resultTeamA");
  var teamBSelect = document.getElementById("resultTeamB");
  var scoreAInput = document.getElementById("resultScoreA");
  var scoreBInput = document.getElementById("resultScoreB");
  var dateInput = document.getElementById("resultDate");
  var previewTeams = document.getElementById("previewTeams");
  var previewScore = document.getElementById("previewScore");
  var previewOutcome = document.getElementById("previewOutcome");
  var confirmation = document.getElementById("resultConfirmation");

  SPARDHA.sports.forEach(function (sport) {
    var option = document.createElement("option");
    option.value = sport.name;
    option.textContent = sport.name;
    sportSelect.appendChild(option);
  });

  function fillTeamSelects(sportName) {
    var teams = SPARDHA.teams.filter(function (team) {
      return team.sport === sportName;
    });

    [teamASelect, teamBSelect].forEach(function (select) {
      select.innerHTML = "";
      var placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = sportName ? "Select team" : "Select a sport first";
      select.appendChild(placeholder);

      teams.forEach(function (team) {
        var option = document.createElement("option");
        option.value = team.name;
        option.textContent = team.name;
        select.appendChild(option);
      });
    });
  }

  function updatePreview() {
    var teamA = teamASelect.value;
    var teamB = teamBSelect.value;
    var scoreA = scoreAInput.value.trim();
    var scoreB = scoreBInput.value.trim();

    previewTeams.textContent = teamA && teamB ? teamA + " vs " + teamB : "Select two teams";

    if (scoreA !== "" && scoreB !== "") {
      previewScore.textContent = scoreA + " – " + scoreB;
      if (Number(scoreA) > Number(scoreB)) {
        previewOutcome.textContent = teamA ? teamA + " win" : "Team A win";
      } else if (Number(scoreA) < Number(scoreB)) {
        previewOutcome.textContent = teamB ? teamB + " win" : "Team B win";
      } else {
        previewOutcome.textContent = "Match drawn";
      }
    } else {
      previewScore.textContent = "—";
      previewOutcome.textContent = "Awaiting score";
    }
  }

  sportSelect.addEventListener("change", function () {
    fillTeamSelects(sportSelect.value);
    setFieldError(teamASelect, "");
    setFieldError(teamBSelect, "");
    updatePreview();
  });

  [teamASelect, teamBSelect].forEach(function (select) {
    select.addEventListener("change", function () {
      setFieldError(select, "");
      updatePreview();
    });
  });

  [scoreAInput, scoreBInput].forEach(function (input) {
    input.addEventListener("input", function () {
      setFieldError(input, "");
      updatePreview();
    });
  });

  dateInput.addEventListener("input", function () {
    setFieldError(dateInput, "");
  });

  /* ---------- Validation ---------- */
  function validateField(id) {
    var input = document.getElementById(id);
    var value = input.value.trim();

    if (id === "resultSport" && !getSport(value)) {
      return "Please select a sport.";
    }

    if (id === "resultDate") {
      if (!value) return "Match date is required.";
      if (value < "2027-03-12" || value > "2027-03-15") return "Match date must fall between 12 and 15 March 2027.";
    }

    if (id === "resultTeamA" && !value) {
      return "Please select Team A.";
    }

    if (id === "resultTeamB") {
      if (!value) return "Please select Team B.";
      if (value === teamASelect.value) return "Team A and Team B must be different.";
    }

    if (id === "resultScoreA" || id === "resultScoreB") {
      if (value === "") return "Score is required.";
      var score = Number(value);
      if (!Number.isInteger(score) || score < 0) return "Enter a whole number of 0 or more.";
      if (score > 999) return "Score cannot exceed 999.";
    }

    return "";
  }

  ["resultSport", "resultDate", "resultTeamA", "resultTeamB", "resultScoreA", "resultScoreB"].forEach(function (id) {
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

  /* ---------- Submit ---------- */
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var fields = ["resultSport", "resultDate", "resultTeamA", "resultTeamB", "resultScoreA", "resultScoreB"];
    var firstInvalid = null;

    fields.forEach(function (id) {
      var input = document.getElementById(id);
      var message = validateField(id);
      setFieldError(input, message);
      if (message && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      showToast("Please correct the highlighted fields.", "error");
      return;
    }

    var sport = getSport(sportSelect.value);
    var teamA = teamASelect.value;
    var teamB = teamBSelect.value;

    var duplicate = SPARDHA.results.some(function (result) {
      return (
        result.sport === sport.name &&
        ((result.teamA === teamA && result.teamB === teamB) ||
          (result.teamA === teamB && result.teamB === teamA))
      );
    });

    if (duplicate) {
      setFieldError(teamBSelect, "This fixture already has a published result.");
      teamBSelect.focus();
      showToast("A result already exists for this fixture.", "error");
      return;
    }

    var scoreA = Number(scoreAInput.value);
    var scoreB = Number(scoreBInput.value);
    var teamAObj = getTeam(teamA);
    var teamBObj = getTeam(teamB);
    var result = {
      id: nextId("R", SPARDHA.results),
      sport: sport.name,
      round: "League",
      teamA: teamA,
      teamB: teamB,
      scoreA: scoreA,
      scoreB: scoreB,
      detail:
        teamAObj.abbr + " " + scoreA + " – " + scoreB + " " + teamBObj.abbr +
        " · " + formatDate(dateInput.value),
      date: formatDate(dateInput.value),
      venue: sport.venue
    };

    SPARDHA.results.push(result);

    resultsSport = sport.name;
    resultFilters.querySelectorAll(".chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.dataset.sport === sport.name);
    });
    renderResults(resultsSport);
    renderStandings(sport.name);
    document.getElementById("standings").scrollIntoView({ behavior: "smooth", block: "start" });

    var outcome = scoreA > scoreB ? teamA + " win" : scoreA < scoreB ? teamB + " win" : "Match drawn";
    confirmation.innerHTML =
      "<h4>Result published</h4>" +
      "<p><b>" + escapeHtml(teamA) + " " + scoreA + " – " + scoreB + " " + escapeHtml(teamB) +
      "</b> · " + escapeHtml(sport.name) + " · " + escapeHtml(formatDate(dateInput.value)) + ".</p>" +
      "<p>Outcome: <b>" + escapeHtml(outcome) + "</b>. The " + escapeHtml(sport.name) +
      " points table has been recalculated.</p>";
    confirmation.classList.add("show");

    form.reset();
    clearFormErrors(form);
    fillTeamSelects("");
    updatePreview();

    showToast("<b>Result published!</b> " + escapeHtml(teamA) + " " + scoreA + " – " + scoreB + " " + escapeHtml(teamB), "success");
  });

  form.addEventListener("reset", function () {
    setTimeout(function () {
      clearFormErrors(form);
      fillTeamSelects("");
      updatePreview();
    }, 0);
  });

  var resetButton = form.querySelector('button[type="reset"]');
  if (resetButton) {
    resetButton.addEventListener("click", function () {
      confirmation.classList.remove("show");
    });
  }

  /* ---------- Initial render ---------- */
  renderStandings(standingsSport);
  renderResults(resultsSport);
  fillTeamSelects("");
  updatePreview();
})();
