/* ============================================================
   SPARDHA 2027 — Fixtures page
   Grouped fixture table (rowspan + colspan), sport filtering
   and a live countdown to the next scheduled match.
   ============================================================ */

(function initFixturesPage() {
  var body = document.getElementById("fixturesBody");
  if (!body) return;

  var filters = document.getElementById("fixtureFilters");
  var countLabel = document.getElementById("fixtureCount");
  var activeSport = "All";

  function statusBadge(status) {
    var className = status === "Completed" ? "badge-done" : status === "Live" ? "badge-live" : "badge-scheduled";
    return '<span class="badge ' + className + '">' + escapeHtml(status) + "</span>";
  }

  function renderFixtures() {
    body.innerHTML = "";

    var sportsToShow = activeSport === "All"
      ? SPARDHA.sports
      : SPARDHA.sports.filter(function (sport) {
          return sport.name === activeSport;
        });

    var total = 0;

    sportsToShow.forEach(function (sport) {
      var matches = SPARDHA.fixtures.filter(function (fixture) {
        return fixture.sport === sport.name;
      });
      if (!matches.length) return;

      total += matches.length;

      var groupRow = document.createElement("tr");
      groupRow.className = "row-group";
      groupRow.innerHTML =
        '<td colspan="7">' + escapeHtml(sport.name) + " · " + escapeHtml(sport.venue) +
        " · " + matches.length + " league matches</td>";
      body.appendChild(groupRow);

      matches.forEach(function (fixture, index) {
        var row = document.createElement("tr");
        var cells = "";

        if (index === 0) {
          cells += '<td rowspan="' + matches.length + '" class="team-cell">' + escapeHtml(sport.name) + "</td>";
        }

        cells +=
          "<td><strong>" + escapeHtml(fixture.teamA) + '</strong> <span style="color:#5f7290; font-size:0.68rem; letter-spacing:0.08em; text-transform:uppercase;">vs</span> <strong>' + escapeHtml(fixture.teamB) + "</strong></td>" +
          "<td>" + escapeHtml(fixture.round) + "</td>" +
          '<td class="date-cell">' + formatDate(fixture.date) + "</td>" +
          '<td class="center">' + escapeHtml(fixture.time) + " IST</td>" +
          "<td>" + escapeHtml(fixture.venue) + "</td>" +
          "<td>" + statusBadge(fixture.status) + "</td>";

        row.innerHTML = cells;
        body.appendChild(row);
      });
    });

    if (!total) {
      var emptyRow = document.createElement("tr");
      emptyRow.innerHTML =
        '<td colspan="7" style="padding:0; border:0;">' +
          '<div class="empty-state" style="border:0; border-radius:0;">' +
            "<strong>No fixtures found</strong>Pick another sport to see its matches." +
          "</div>" +
        "</td>";
      body.appendChild(emptyRow);
    }

    if (countLabel) {
      countLabel.textContent = total + (total === 1 ? " match" : " matches");
    }
  }

  filters.addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;

    filters.querySelectorAll(".chip").forEach(function (button) {
      button.classList.remove("active");
    });
    chip.classList.add("active");
    activeSport = chip.dataset.sport;
    renderFixtures();
  });

  renderFixtures();

  /* ---------- Next match countdown ---------- */
  var nextTitle = document.getElementById("nextMatchTitle");
  var nextMeta = document.getElementById("nextMatchMeta");
  var nextCountdown = document.getElementById("nextMatchCountdown");

  var scheduled = SPARDHA.fixtures
    .filter(function (fixture) {
      return fixture.status === "Scheduled";
    })
    .sort(function (a, b) {
      return new Date(a.date + "T" + a.time) - new Date(b.date + "T" + b.time);
    });

  var next = scheduled[0];

  if (next && nextTitle && nextMeta) {
    nextTitle.textContent = next.teamA + " vs " + next.teamB;
    nextMeta.textContent =
      next.sport + " · " + next.round + " · " + formatDate(next.date) + " at " +
      next.time + " IST · " + next.venue;

    if (nextCountdown) {
      startCountdown(next.date + "T" + next.time + ":00+05:30", nextCountdown);
    }
  } else if (nextTitle) {
    nextTitle.textContent = "League stage complete";
    nextMeta.textContent = "Knockout fixtures will be announced after the final league match.";
  }
})();
