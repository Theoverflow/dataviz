(() => {
  const { gsap, ScrollTrigger, SplitText } = window;
  const story = document.querySelector('.story');
  if (!story || !gsap || !ScrollTrigger) return;
  const stage = story.querySelector('.stage');
  const scenes = [...stage.querySelectorAll('.scene')];

  gsap.registerPlugin(ScrollTrigger);
  if (SplitText) gsap.registerPlugin(SplitText);

  const shots = [
    { name: 'origine', at: 0, drift: [1, 1.11], y: 2 },
    { name: 'naissance', at: 1, drift: [0.94, 1.13], y: 0, rotation: -6 },
    { name: 'révélation', at: 2.04, drift: [1.02, 1.26], y: -3 },
    { name: 'architecture', at: 3.04, drift: [1.01, 1.38], y: -2, exposure: 0.28 },
    { name: 'connexion', at: 4.34, drift: [1.14, 1.02], y: 0, exposure: 0.56 },
    { name: 'promesse', at: 5.52, drift: [1.14, 1.02], y: -2, exposure: 0.56 },
  ];
  const end = 6.78;

  const context = gsap.context(() => {
    const media = gsap.matchMedia();
    media.add({
      desktop: '(width >= 64rem)',
      tablet: '(48rem <= width < 64rem)',
      mobile: '(width < 48rem)',
      reduce: '(prefers-reduced-motion: reduce)',
      compact: '(height < 22rem)',
    }, ({ conditions }) => {
      if (conditions.reduce || conditions.compact) return;

      const depth = conditions.desktop ? 1 : conditions.tablet ? 0.72 : 0.47;
      const splits = [];
      story.classList.add('is-directed');

      const film = gsap.timeline({ defaults: { ease: 'none' } });
      scenes.forEach((scene, index) => {
        const shot = shots[index];
        const next = shots[index + 1];
        const art = scene.querySelector('.art');
        const heading = scene.querySelector('h2');
        const chapter = scene.querySelector('.chapter');
        const signature = scene.querySelector('.signature');
        const scan = scene.querySelector('.scan');
        let title = heading;

        if (SplitText && !conditions.mobile && index > 0) {
          const split = SplitText.create(heading, { type: 'lines', linesClass: 'line' });
          splits.push(split);
          title = split.lines;
        }

        const exposure = shot.exposure ?? 0.37;
        const hold = next ? next.at - shot.at : end - shot.at;
        const reveal = index ? exposure * 0.52 : 0;
        const fade = index === 3 ? 0.18 : 0.22;
        const sceneMotion = gsap.timeline({ defaults: { ease: 'none' } })
          .addLabel('entrée', 0)
          .addLabel('exposition', reveal)
          .addLabel('passage', hold)
          .fromTo(art, {
            scale: 1 + (shot.drift[0] - 1) * depth,
            rotation: (shot.rotation ?? 0) * depth,
          }, {
            scale: 1 + (shot.drift[1] - 1) * depth,
            yPercent: shot.y * depth,
            rotation: 0,
            ease: index === 3 ? 'power2.in' : 'sine.inOut',
            duration: hold + (next?.exposure ?? (next ? 0.37 : 0)),
          }, 'entrée');

        if (index) {
          sceneMotion.fromTo(scene, { opacity: 0 }, { opacity: 1, duration: exposure }, 'entrée')
            .fromTo(chapter, { opacity: 0, y: 9 * depth },
              { opacity: 1, y: 0, duration: 0.23, ease: 'power2.out' }, 'exposition')
            .fromTo(title, { opacity: 0, y: 24 * depth },
              { opacity: 1, y: 0, duration: 0.36, stagger: 0.035, ease: 'power2.out' }, 'exposition+=0.05');
        }
        if (scan) {
          sceneMotion.fromTo(scan, { yPercent: -280, opacity: 0 },
            { yPercent: -120, opacity: 0.65, duration: 0.17 }, 'exposition')
            .to(scan, { yPercent: 290, opacity: 0, duration: 0.52, ease: 'sine.out' });
        }
        if (signature) {
          sceneMotion.fromTo(signature, { opacity: 0, y: 13 * depth },
            { opacity: 1, y: 0, duration: 0.28 }, 'exposition+=0.32');
        }
        if (next) {
          const exit = index ? [chapter, heading] : [chapter, heading, scene.querySelector('.wordmark')];
          sceneMotion.to(exit, { opacity: 0, y: -12 * depth, duration: fade }, 'passage-=0.03')
            .to(scene, { opacity: 0, duration: 0.03 }, hold + (next.exposure ?? 0.37));
        }

        film.addLabel(shot.name, shot.at).add(sceneMotion, shot.at);
      });

      ScrollTrigger.create({
        id: 'wafer',
        trigger: story,
        animation: film,
        start: 'top top',
        end: 'bottom bottom',
        pin: stage,
        pinType: 'transform',
        pinSpacing: false,
        scrub: conditions.mobile ? true : 0.36,
      });

      return () => {
        splits.forEach(split => split.revert());
        story.classList.remove('is-directed');
      };
    }, story);
    return () => media.revert();
  }, story);

  window.addEventListener('pagehide', event => {
    if (!event.persisted) context.revert();
  });
})();
