document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search");
  const clearBtn = document.getElementById("clear-search");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".card");
  const emptyState = document.getElementById("empty-state");
  const resetBtn = document.getElementById("reset-filter");

  let activeRole = "all";

  // Staggered entrance delay
  cards.forEach(function (card, index) {
    card.style.animationDelay = Math.min(index * 45, 360) + "ms";
  });

  function applyFilters() {
    const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
    let visibleCount = 0;

    if (clearBtn) {
      clearBtn.hidden = keyword.length === 0;
    }

    cards.forEach(function (card) {
      const name = card.querySelector("h2")?.textContent.toLowerCase() || "";
      const tiktok = card.querySelector(".tiktok")?.textContent.toLowerCase() || "";
      const role = (card.dataset.role || "").toLowerCase();

      const matchesRole = activeRole === "all" || role === activeRole;
      const matchesKeyword =
        keyword === "" ||
        name.includes(keyword) ||
        tiktok.includes(keyword) ||
        role.includes(keyword);

      if (matchesRole && matchesKeyword) {
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", function () {
      searchInput.value = "";
      searchInput.focus();
      applyFilters();
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeRole = (btn.dataset.role || "all").toLowerCase();
      applyFilters();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (searchInput) {
        searchInput.value = "";
      }
      activeRole = "all";
      filterBtns.forEach(function (b) {
        const isAll = (b.dataset.role || "") === "all";
        b.classList.toggle("active", isAll);
        b.setAttribute("aria-selected", isAll ? "true" : "false");
      });
      applyFilters();
    });
  }
});

function openWA(number, event) {
  if (event) {
    event.preventDefault();
  }

  const appLink = "whatsapp://send?phone=" + number;
  const webLink = "https://api.whatsapp.com/send?phone=" + number;

  window.location.href = appLink;

  setTimeout(function () {
    window.open(webLink, "_blank", "noopener,noreferrer");
  }, 700);

  return false;
}

function openTikTok(username, event) {
  if (event) {
    event.preventDefault();
  }

  const url = "https://www.tiktok.com/@" + username;
  window.open(url, "_blank", "noopener,noreferrer");
  return false;
}
