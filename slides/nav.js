// Arrow keys, space and PageUp/PageDown step through the deck. No visible controls.
(function () {
  var deck = ["open.html", "problem.html", "approach.html", "run.html", "results.html", "postmortem.html", "close.html"];
  var here = location.pathname.split("/").pop() || "open.html";
  var i = deck.indexOf(here);
  if (i < 0) return;
  document.addEventListener("keydown", function (e) {
    var next = { ArrowRight: 1, PageDown: 1, " ": 1, ArrowLeft: -1, PageUp: -1 }[e.key];
    if (!next) return;
    var j = i + next;
    if (j >= 0 && j < deck.length) location.href = deck[j];
  });
})();
