gsap.registerPlugin(ScrollTrigger);

let items = [
  ".security__parent-child h5",
  ".security__parent-child h1",
  ".security__parent-child p",
  ".security-btn button",
  ".security__parent img",
  ".header-img img",
  ".apply__parent img",
  ".apply__parent-child",
  ".info__parent-child"
];

items.forEach((el, i) => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: "top 90%" },
    x: i % 2 === 0 ? -120 : 120,
    y: i % 3 === 0 ? 120 : 0,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
  });
});
