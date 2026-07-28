// Subtle reveal-on-scroll for each screen frame in the flow.
// Purely presentational — no effect on the mock UI's static content.

document.addEventListener('DOMContentLoaded', function () {
  var frames = document.querySelectorAll('.frame-wrap');
  var connectors = document.querySelectorAll('.connector');

  [].concat([].slice.call(frames), [].slice.call(connectors)).forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  frames.forEach(function (f) { observer.observe(f); });
  connectors.forEach(function (c) { observer.observe(c); });
});
