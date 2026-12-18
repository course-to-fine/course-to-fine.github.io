// Steps the run demo: one step every 3 s, then holds on the answer.
// Press R to replay. Actions used at each step come from the run's trace.
(function () {
  var STEP_MS = 3000;
  var actions = [1, 4, 9, 12, 20, 46, 56];
  var imgs = document.querySelectorAll(".run .frame img");
  var items = document.querySelectorAll(".run .steps li");
  var notes = document.querySelectorAll(".run .now p");
  var bar = document.querySelector(".run .budget div");
  var timer = null;

  function show(n) {
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].classList.toggle("on", i === n);
      notes[i].classList.toggle("on", i === n);
      items[i].classList.toggle("on", i === n);
      items[i].classList.toggle("done", i < n);
    }
    bar.style.width = (100 * actions[n] / 150).toFixed(1) + "%";
  }

  function play() {
    var n = 0;
    clearInterval(timer);
    show(0);
    timer = setInterval(function () {
      n += 1;
      if (n >= imgs.length) { clearInterval(timer); return; }
      show(n);
    }, STEP_MS);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "r" || e.key === "R") play();
  });

  var m = /step=(\d)/.exec(location.hash);
  if (m) {
    document.documentElement.classList.add("still");
    show(Math.min(imgs.length, Math.max(1, +m[1])) - 1);
  } else {
    play();
  }
})();
