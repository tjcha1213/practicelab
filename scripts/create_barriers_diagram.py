#!/usr/bin/env python3
"""Generate the standalone interactive barriers diagram for GitHub Pages."""

from pathlib import Path


OUTPUT = Path(__file__).resolve().parents[1] / "barriers.html"

HTML = r'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Interactive diagram of overlapping barriers to recognizing displaced people's qualifications.">
  <title>Nonrecognition: overlapping barriers</title>
  <style>
    :root {
      --black: #111;
      --white: #fff;
      --gray-50: #f7f7f7;
      --gray-100: #ececec;
      --gray-600: #626262;
      --blue: #2f6fb0;
      --teal: #218c86;
      --amber: #c58a24;
      font-family: Arial, Helvetica, sans-serif;
      color: var(--black);
      background: var(--white);
    }

    * { box-sizing: border-box; }
    body { margin: 0; background: var(--white); }
    button, a { font: inherit; }
    .skip-link { position: fixed; top: -5rem; left: 1rem; z-index: 20; padding: .75rem 1rem; color: var(--white); background: var(--black); }
    .skip-link:focus { top: 1rem; }
    .page { width: min(1500px, 100%); margin: 0 auto; padding: clamp(1.25rem, 3vw, 3rem); }
    .topbar { display: flex; justify-content: space-between; gap: 1rem; align-items: center; padding-bottom: 1rem; border-bottom: 1px solid var(--black); }
    .back-link { min-height: 40px; display: inline-flex; align-items: center; padding: .55rem .8rem; border: 1px solid var(--black); color: var(--black); text-decoration: none; }
    .back-link:hover, .back-link:focus-visible { color: var(--white); background: var(--black); }
    .kicker { margin: 0; font-size: .85rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
    header { padding: clamp(2rem, 5vw, 4.5rem) 0 2rem; }
    h1 { max-width: 1000px; margin: 0 0 .75rem; font-size: clamp(2.6rem, 6vw, 6rem); line-height: .98; letter-spacing: -.055em; }
    .subtitle { max-width: 900px; margin: 0; color: var(--gray-600); font-size: clamp(1.1rem, 2vw, 1.6rem); line-height: 1.45; }
    .workspace { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(340px, .85fr); gap: clamp(1.5rem, 4vw, 4rem); align-items: start; }
    .diagram-card, .detail-panel { border: 1px solid var(--black); background: var(--white); }
    .diagram-card { padding: clamp(.75rem, 2vw, 1.5rem); }
    svg { width: 100%; height: auto; display: block; }
    .barrier { cursor: pointer; outline: none; }
    .barrier .shape { stroke-width: 2; transition: opacity .18s, stroke-width .18s; }
    .barrier .hit-ring { fill: transparent; stroke: transparent; stroke-width: 10; }
    .barrier:hover .shape, .barrier.is-active .shape { opacity: .72; stroke-width: 6; }
    .barrier:focus-visible .hit-ring { stroke: var(--black); stroke-dasharray: 8 8; }
    .diagram-label { font-size: 19px; font-weight: 700; letter-spacing: .06em; text-anchor: middle; pointer-events: none; }
    .diagram-copy { font-size: 16px; text-anchor: middle; pointer-events: none; }
    .center-control { cursor: pointer; outline: none; }
    .center-control rect { fill: var(--white); stroke: var(--black); stroke-width: 2; transition: stroke-width .18s, fill .18s; }
    .center-control:hover rect, .center-control.is-active rect { fill: var(--gray-100); stroke-width: 5; }
    .center-control:focus-visible rect { stroke-width: 6; stroke-dasharray: 8 6; }
    .center-title { font-size: 17px; font-weight: 700; text-anchor: middle; pointer-events: none; }
    .diagram-caption { margin: .75rem 0 0; color: var(--gray-600); font-size: .9rem; line-height: 1.45; }
    .consequences { margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--black); }
    .consequences h2 { margin: 0 0 .75rem; font-size: 1rem; }
    .consequence-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: .6rem; margin: 0; padding: 0; list-style: none; }
    .consequence-list li { min-height: 68px; display: grid; place-items: center; padding: .75rem; border: 1px solid var(--black); font-weight: 700; text-align: center; }
    .detail-panel { position: sticky; top: 1rem; }
    .panel-heading { padding: 1.25rem; border-bottom: 1px solid var(--black); }
    .panel-heading span { display: block; margin-bottom: .35rem; color: var(--gray-600); font-size: .8rem; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; }
    .panel-heading h2 { margin: 0; font-size: clamp(1.65rem, 3vw, 2.5rem); }
    .detail-list { margin: 0; }
    .detail-list div { padding: 1.1rem 1.25rem; border-bottom: 1px solid var(--black); }
    .detail-list dt { margin-bottom: .35rem; font-size: .82rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
    .detail-list dd { margin: 0; color: var(--gray-600); font-size: 1rem; line-height: 1.5; }
    .controls { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: .5rem; padding: 1.25rem; }
    .controls button { min-height: 44px; border: 1px solid var(--black); color: var(--black); background: var(--white); cursor: pointer; }
    .controls button:hover, .controls button:focus-visible { color: var(--white); background: var(--black); }
    .controls button:disabled { color: #aaa; border-color: #bbb; background: var(--white); cursor: default; }
    .step-status { margin: 0; padding: 0 1.25rem 1.25rem; color: var(--gray-600); font-size: .9rem; }
    .notes { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
    details { border: 1px solid var(--black); background: var(--white); }
    summary { padding: 1rem; cursor: pointer; font-weight: 700; }
    details div { padding: 0 1rem 1rem; color: var(--gray-600); line-height: 1.5; }
    details ul { margin: 0; padding-left: 1.2rem; }
    details li + li { margin-top: .45rem; }
    details p { margin: 0; }
    :focus-visible { outline: 3px solid var(--black); outline-offset: 3px; }

    @media (max-width: 950px) {
      .workspace { grid-template-columns: 1fr; }
      .detail-panel { position: static; }
    }

    @media (max-width: 650px) {
      .page { padding: 1rem; }
      .topbar { align-items: flex-start; }
      .kicker { max-width: 180px; }
      .consequence-list, .notes { grid-template-columns: 1fr; }
      .diagram-label { font-size: 34px; }
      .diagram-copy { font-size: 26px; }
      .center-title { font-size: 24px; }
      .controls { grid-template-columns: 1fr; }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }
    }
  </style>
</head>
<body>
  <a class="skip-link" href="#interactive-diagram">Skip to diagram</a>
  <main class="page">
    <div class="topbar">
      <p class="kicker">Interactive policy visual</p>
      <a class="back-link" href="index.html#problem">Back to presentation</a>
    </div>

    <header>
      <h1>Nonrecognition: overlapping barriers</h1>
      <p class="subtitle">Why existing skills do not automatically become usable qualifications</p>
    </header>

    <div class="workspace" id="interactive-diagram">
      <section class="diagram-card" aria-labelledby="diagram-heading">
        <h2 id="diagram-heading" class="kicker">Select a barrier or the center</h2>
        <svg viewBox="0 0 780 620" role="img" aria-labelledby="svg-title svg-desc">
          <title id="svg-title">Three overlapping barriers contributing to nonrecognition</title>
          <desc id="svg-desc">Documentation, procedures, and access to support overlap around qualifications remaining unrecognized. Select any circle or the center for details.</desc>

          <g class="barrier" data-state="documentation" tabindex="0" role="button" aria-label="Documentation barrier">
            <circle class="shape" cx="280" cy="245" r="190" fill="#2f6fb0" fill-opacity=".34" stroke="#2f6fb0" />
            <circle class="hit-ring" cx="280" cy="245" r="190" />
            <text class="diagram-label" x="185" y="132">DOCUMENTATION</text>
            <text class="diagram-copy" x="175" y="158">Missing certificates;</text>
            <text class="diagram-copy" x="175" y="180">difficult verification.</text>
          </g>

          <g class="barrier" data-state="procedures" tabindex="0" role="button" aria-label="Procedures barrier">
            <circle class="shape" cx="500" cy="245" r="190" fill="#218c86" fill-opacity=".34" stroke="#218c86" />
            <circle class="hit-ring" cx="500" cy="245" r="190" />
            <text class="diagram-label" x="605" y="132">PROCEDURES</text>
            <text class="diagram-copy" x="610" y="158">Complex requirements;</text>
            <text class="diagram-copy" x="610" y="180">unclear guidance.</text>
          </g>

          <g class="barrier" data-state="access" tabindex="0" role="button" aria-label="Access to support barrier">
            <circle class="shape" cx="390" cy="405" r="190" fill="#c58a24" fill-opacity=".34" stroke="#c58a24" />
            <circle class="hit-ring" cx="390" cy="405" r="190" />
            <text class="diagram-label" x="390" y="525">ACCESS TO SUPPORT</text>
            <text class="diagram-copy" x="390" y="551">Fees and time costs;</text>
            <text class="diagram-copy" x="390" y="573">caregiving or digital barriers.</text>
          </g>

          <g class="center-control" data-state="combined" tabindex="0" role="button" aria-label="Combined effects of overlapping barriers">
            <rect x="250" y="272" width="280" height="90" rx="8" />
            <text class="center-title" x="390" y="310">QUALIFICATIONS REMAIN</text>
            <text class="center-title" x="390" y="335">UNRECOGNIZED</text>
          </g>
        </svg>

        <p class="diagram-caption">Barriers can operate separately or together; all three need not be present. Circle sizes and overlaps are conceptual—not population estimates.</p>

        <div class="consequences" aria-labelledby="consequences-title">
          <h2 id="consequences-title">Potential consequences of nonrecognition</h2>
          <ul class="consequence-list">
            <li>Restricted job choices</li>
            <li>Work below skill level</li>
            <li>Prolonged income insecurity</li>
          </ul>
        </div>
      </section>

      <aside class="detail-panel" aria-live="polite" aria-atomic="true">
        <div class="panel-heading">
          <span id="panel-step">Step 1 of 4</span>
          <h2 id="panel-title">Documentation</h2>
        </div>
        <dl class="detail-list">
          <div><dt>The barrier</dt><dd id="barrier-detail"></dd></div>
          <div><dt>Protection implications</dt><dd id="protection-detail"></dd></div>
          <div><dt>Proposed response</dt><dd id="response-detail"></dd></div>
        </dl>
        <div class="controls" aria-label="Guided diagram controls">
          <button id="previous" type="button">Previous</button>
          <button id="next" type="button">Next</button>
          <button id="reset" type="button">Reset</button>
        </div>
        <p class="step-status" id="step-status">Use the controls, select a shape, or press the left and right arrow keys.</p>
      </aside>
    </div>

    <div class="notes">
      <details>
        <summary>Interpretation guardrails</summary>
        <div>
          <ul>
            <li>An exclusion error means an eligible person is left unserved by the assistance program. Nonrecognition itself is not automatically an exclusion error.</li>
            <li>Recognition may expand agency and employment opportunities, but it does not guarantee a job, fair wages, or freedom from discrimination.</li>
            <li>Protection and belonging do not depend on economic contribution.</li>
          </ul>
        </div>
      </details>
      <details>
        <summary>Source note</summary>
        <div><p>Conceptual synthesis informed by Ardila Vargas, Dávalos, and García-Suaza, <cite>Barriers to the Integration of Venezuelan Migrants and Refugees in Colombia</cite> (World Bank, 2023), pp. 15, 19, 21. The report documents documentation and information barriers and differentiated barriers affecting women and young people. The interventions and causal relationships shown here are policy analysis, not estimated effects.</p></div>
      </details>
    </div>
  </main>

  <script>
    const sequence = ['documentation', 'procedures', 'access', 'combined'];
    const content = {
      documentation: {
        title: 'Documentation',
        barrier: 'Certificates or supporting records may be missing, inaccessible, or difficult to verify.',
        protection: 'People may struggle to demonstrate qualifications they already possess.',
        response: 'Help retrieve and verify records, with approved alternative assessments where documentation is unavailable.'
      },
      procedures: {
        title: 'Procedures',
        barrier: 'Applicants may not understand recognition requirements or know that assistance exists.',
        protection: 'Eligible people may never apply, submit incomplete applications, or abandon the process.',
        response: 'Provide clear guidance and individual application support through trusted local and displaced-led organizations.'
      },
      access: {
        title: 'Access to support',
        barrier: 'Fees, time costs, caregiving responsibilities, or digital barriers may prevent participation.',
        protection: 'A formally available procedure may remain practically inaccessible, particularly to applicants requiring greater assistance.',
        response: 'Offer needs-based financial support, flexible appointments, and accessible in-person assistance.'
      },
      combined: {
        title: 'Combined effects',
        barrier: 'Replacing a missing record may require money, procedural knowledge, and time that an applicant cannot readily spare.',
        protection: 'Permission to work may coexist with restricted opportunities to use existing qualifications.',
        response: 'Combine information, application support, and fair assessment capacity; monitor who remains excluded alongside who completes the process.'
      }
    };

    const shapes = [...document.querySelectorAll('[data-state]')];
    const panelTitle = document.querySelector('#panel-title');
    const panelStep = document.querySelector('#panel-step');
    const barrierDetail = document.querySelector('#barrier-detail');
    const protectionDetail = document.querySelector('#protection-detail');
    const responseDetail = document.querySelector('#response-detail');
    const previousButton = document.querySelector('#previous');
    const nextButton = document.querySelector('#next');
    const resetButton = document.querySelector('#reset');
    let activeIndex = 0;

    function selectState(state, moveFocus = false) {
      activeIndex = sequence.indexOf(state);
      const selected = content[state];
      shapes.forEach((shape) => {
        shape.classList.toggle('is-active', shape.dataset.state === state);
        shape.setAttribute('aria-pressed', String(shape.dataset.state === state));
      });
      panelTitle.textContent = selected.title;
      panelStep.textContent = `Step ${activeIndex + 1} of ${sequence.length}`;
      barrierDetail.textContent = selected.barrier;
      protectionDetail.textContent = selected.protection;
      responseDetail.textContent = selected.response;
      previousButton.disabled = activeIndex === 0;
      nextButton.disabled = activeIndex === sequence.length - 1;
      if (moveFocus) shapes.find((shape) => shape.dataset.state === state).focus();
    }

    shapes.forEach((shape) => {
      shape.addEventListener('click', () => selectState(shape.dataset.state));
      shape.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectState(shape.dataset.state);
        }
      });
    });

    previousButton.addEventListener('click', () => selectState(sequence[Math.max(0, activeIndex - 1)]));
    nextButton.addEventListener('click', () => selectState(sequence[Math.min(sequence.length - 1, activeIndex + 1)]));
    resetButton.addEventListener('click', () => selectState(sequence[0], true));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        selectState(sequence[Math.max(0, activeIndex - 1)]);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        selectState(sequence[Math.min(sequence.length - 1, activeIndex + 1)]);
      }
      if (event.key === 'Home') selectState(sequence[0]);
      if (event.key === 'End') selectState(sequence[sequence.length - 1]);
    });

    selectState(sequence[0]);
  </script>
</body>
</html>
'''


def main() -> None:
    OUTPUT.write_text(HTML, encoding="utf-8")
    print(f"Generated {OUTPUT}")


if __name__ == "__main__":
    main()
