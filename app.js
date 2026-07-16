(function () {
  var STORAGE_KEY = "claude-remote-setup-progress";

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  function updateProgressBar() {
    var boxes = document.querySelectorAll(".step-box");
    var checked = document.querySelectorAll(".step-box:checked");
    var total = boxes.length;
    var count = checked.length;
    document.getElementById("progressTotal").textContent = total;
    document.getElementById("progressCount").textContent = count;
    var pct = total ? Math.round((count / total) * 100) : 0;
    document.getElementById("progressBar").style.width = pct + "%";
  }

  function initCheckboxes() {
    var progress = loadProgress();
    var boxes = document.querySelectorAll(".step-box");

    boxes.forEach(function (box) {
      var step = box.closest(".step");
      var stepId = step.getAttribute("data-step");
      if (progress[stepId]) {
        box.checked = true;
        step.classList.add("done");
      }
      box.addEventListener("change", function () {
        progress[stepId] = box.checked;
        saveProgress(progress);
        step.classList.toggle("done", box.checked);
        updateProgressBar();
      });
    });

    updateProgressBar();
  }

  function initCopyButtons() {
    document.querySelectorAll(".code-block").forEach(function (block) {
      var btn = block.querySelector(".copy-btn");
      var text = block.getAttribute("data-copy");
      if (!btn || !text) return;

      btn.addEventListener("click", function () {
        navigator.clipboard.writeText(text).then(function () {
          var original = btn.textContent;
          btn.textContent = "Copied!";
          btn.classList.add("copied");
          setTimeout(function () {
            btn.textContent = original;
            btn.classList.remove("copied");
          }, 1600);
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCheckboxes();
    initCopyButtons();
  });
})();
