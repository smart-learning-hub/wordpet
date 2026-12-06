'use strict';

const CACHE = 'wordpet-v3.4.0-alpha.34.5';
const ASSETS = [
  './chinese-map.js?v=3.4.0-alpha.34', './progression.js?v=3.4.0-alpha.34.5',
  './course/sfcs.js?v=3.4.0-alpha.34',
  './course/p4-exam.js?v=3.4.0-alpha.34',
  './course/p4-audio.js?v=3.4.0-alpha.34',
  './course/voice.js?v=3.4.0-alpha.34',
  './learning.js?v=3.4.0-alpha.34', './learning-ui.js?v=3.4.0-alpha.34.5', './course/approved-001.js?v=3.4.0-alpha.34',
  './index.html', './app.js?v=3.4.0-alpha.34.5',
  './bank.js?v=3.4.0-alpha.34', './engine.js?v=3.4.0-alpha.34.5', './grammar31.js?v=3.1.0',
  './course/curriculum.js?v=3.4.0-alpha.34', './course/player.js?v=3.4.0-alpha.34',
  './course/specialisms.js?v=3.4.0-alpha.34', './course/recorder.js?v=3.4.0-alpha.34',
  './course/a1-room-inventory.mp3',
  './course/a2-book-a-room.mp3',
  './course/b1-take-responsibility.mp3',
  './course/b2-elephant-in-room.mp3',
  './course/b1-put-off.mp3',
  './course/a2-by-or-until.mp3',
  './course/b2-re-prefix.mp3',
  './course/b2-contrastive-stress.mp3',
  './course/b2-evidence-inference.mp3',
  './course/b2-report-denominator.mp3',
  './course/c1-concession-argument.mp3',
  './course/c2-policy-implicature.mp3',
  './course/c1-mediate-access-notice.mp3',
  './course/a1-name-spelling.mp3',
  './course/a1-door-notices.mp3',
  './course/a2-appointment-confirmation.mp3',
  './course/b1-ask-for-alternative.mp3',
  './course/c2-attribute-claim.mp3',
  './course/c2-conditional-obligations.mp3',
  './course/a1-at-or-in.mp3',
  './course/a2-phone-name-confirmation.mp3',
  './course/b2-raise-a-concern.mp3',
  './course/c1-scope-negation.mp3',
  './course/a1-price-per-item.mp3',
  './course/b1-draw-a-conclusion.mp3',
  './course/c1-handover-priorities.mp3',
  './course/a1-short-invitation.mp3',
  './course/a2-countable-containers.mp3',
  './course/b2-under-time-pressure.mp3',
  './course/c2-qualification-edits.mp3',
  './course/a2-reading-timetables.mp3',
  './course/b1-polite-requests.mp3',
  './course/c1-disagreement-in-synthesis.mp3',
  './course/a2-clarify-a-direction.mp3',
  './course/b1-corrected-announcement.mp3',
  './course/c2-unreal-past-results.mp3',
  './course/a1-have-meals.mp3',
  './course/b1-sequence-a-procedure.mp3',
  './course/c1-draw-on-evidence.mp3',
  './course/a2-pick-up.mp3',
  './course/b1-past-ed-endings.mp3',
  './course/c2-compare-policy-definitions.mp3',
  './course/a1-teen-ty.mp3',
  './course/b2-relay-mixed-audience.mp3',
  './course/c1-move-the-goalposts.mp3',
  './course/a2-un-adjectives.mp3',
  './course/b2-write-balanced-comparison.mp3',
  './course/c2-listen-to-scope-repair.mp3',
  './course/b1-used-to-past-habits.mp3',
  './course/b2-reference-clear-antecedents.mp3',
  './course/c1-reply-to-a-complaint.mp3',
  './course/a1-turn-on-off.mp3',
  './course/b1-relay-an-event-change.mp3',
  './course/c2-collocations-bear-on.mp3',
  './course/a1-relay-opening-hours.mp3',
  './course/b2-modals-for-past-evidence.mp3',
  './course/c1-listen-to-qualified-agreement.mp3',
  './course/a2-apology-and-repair.mp3',
  './course/b2-follow-up-on-a-request.mp3',
  './course/c2-reframe-a-loaded-question.mp3',
  './course/a1-first-then-finally.mp3',
  './course/a2-make-do-common-tasks.mp3',
  './course/b2-disagree-and-build.mp3',
  './course/c2-red-herring-relevance.mp3',
  './course/a1-get-someones-attention.mp3',
  './course/a2-relay-meal-options.mp3',
  './course/b1-issue-word-senses.mp3',
  './course/c1-single-out-a-factor.mp3',
  './course/a1-form-regular-plurals.mp3',
  './course/a2-but-because-links.mp3',
  './course/b1-under-the-weather.mp3',
  './course/c2-water-down-a-proposal.mp3',
  './course/a1-a-piece-of-cake.mp3',
  './course/a2-keep-an-eye-on.mp3',
  './course/b1-since-for-durations.mp3',
  './course/c1-plain-technical-language.mp3',
  './course/b1-agent-word-endings.mp3',
  './course/b2-despite-in-spite-of.mp3',
  './course/b2-listen-for-review-priorities.mp3',
  './course/c1-address-word-senses.mp3',
  './course/b2-run-word-senses.mp3',
  './course/c2-material-word-senses.mp3',
  './course/c1-subject-to-conditions.mp3',
  './course/c2-without-prejudice-scope.mp3',
  './course/c1-nominalisation-agency.mp3',
  './course/c2-productive-prefix-scope.mp3',
  './course/c1-stress-in-word-families.mp3',
  './course/c2-prosodic-boundaries.mp3',
  './course/a1-room-articles.mp3',
  './course/b1-get-used-to-change.mp3',
  './course/a2-return-a-purchase.mp3',
  './course/c1-reconcile-different-counts.mp3',
  './course/a1-present-simple-routine.mp3',
  './course/a2-reserve-or-available.mp3',
  './course/b1-voicemail-callback-details.mp3',
  './course/b2-compare-cost-over-time.mp3',
  './course/c2-report-inconsistent-measures.mp3',
  './course/a1-routine-frequency.mp3',
  './course/b1-voicemail-confirm-digits.mp3',
  './course/b2-embedded-question-order.mp3',
  './course/c1-invite-quiet-participants.mp3',
  './course/a1-describe-actions-now.mp3',
  './course/a2-write-a-weekend-update.mp3',
  './course/b1-background-and-interruption.mp3',
  './course/b2-whether-before-an-infinitive.mp3',
  './course/c1-handover-confirm-accountability.mp3',
  './course/a1-point-to-things.mp3',
  './course/a2-cheaper-than.mp3',
  './course/a2-possessive-pronouns.mp3',
  './course/b1-real-first-conditional.mp3',
  './course/b1-ask-for-more-time.mp3',
  './course/a1-read-room-numbers.mp3',
  './course/a2-quantify-remaining-supplies.mp3',
  './course/b1-reported-request.mp3',
  './course/b2-even-if-even-though.mp3',
  './course/c1-reconcile-meeting-minutes.mp3',
  './course/a1-store-label-size-colour.mp3',
  './course/a2-ask-about-last-time.mp3',
  './course/b1-finished-past-time.mp3',
  './course/c2-quantifiers-and-domain.mp3',
  './course/c2-word-parts-proof-resistant.mp3',
  './course/batch-001.js?v=3.4.0-alpha.34',
  './course/a1-wear-or-carry.mp3',
  './course/a2-miss-common-meanings.mp3',
  './course/a2plus-bring-or-take.mp3',
  './course/b1-experience-and-finished-time.mp3',
  './course/b1-passive-agent-focus.mp3',
  './course/b1plus-perfect-result-and-activity.mp3',
  './course/b1plus-past-perfect-reference-point.mp3',
  './course/b2-future-perfect-milestones.mp3',
  './course/b1-make-reach-decision.mp3',
  './course/b2-read-claim-versus-measure.mp3',
  './course/b1-during-or-while.mp3',
  './course/b1-responsible-for.mp3',
  './course/b1-have-difficulty-doing.mp3',
  './course/b1plus-run-out-of-supplies.mp3',
  './course/a2-look-after-someone.mp3',
  './course/b1-interrupt-and-return-floor.mp3',
  './course/a2-listen-library-instructions.mp3',
  './course/b2-listen-evidence-and-proposal.mp3',
  './course/a2plus-listen-kit-pickup-and-return.mp3',
  './course/b2-listen-trial-comparison.mp3',
  './course/a1-listen-ship-and-sheep.mp3',
  './course/a2-sounds-of-plural-s.mp3',
  './course/repeat.mp3', './course/schedule.mp3', './course/reason.mp3',
  './course/revision.mp3', './manifest.webmanifest', './icon-192.png', './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(ASSETS.map(asset => new Request(asset, {cache: 'reload'})))
  ));
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('wordpet-') && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function cachedAsset(request, url) {
  const cache = await caches.open(CACHE);
  const response = await cache.match(url);
  if (!response) return fetch(request);
  const range = request.headers.get('Range');
  if (!range || !url.pathname.endsWith('.mp3')) return response;
  const bytes = await response.arrayBuffer();
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const length = bytes.byteLength;
  let start = length, end = length - 1;
  if (match && (match[1] || match[2])) {
    if (!match[1]) {
      const suffix = Number(match[2]);
      if (Number.isSafeInteger(suffix) && suffix > 0) start = Math.max(0, length - suffix);
    } else {
      start = Number(match[1]);
      if (match[2]) end = Math.min(Number(match[2]), length - 1);
    }
  }
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start > end) {
    return new Response(null, {status: 416, headers: {'Content-Range': `bytes */${length}`}});
  }
  return new Response(bytes.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${bytes.byteLength}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope);
  const entry = new URL('index.html', scope);
  if (request.mode === 'navigate' && [scope.pathname, entry.pathname].includes(url.pathname)) {
    // Serve the HTML and scripts from the same installed version while an update waits.
    event.respondWith(caches.open(CACHE).then(async cache =>
      await cache.match(entry) || fetch(request)
    ));
    return;
  }
  if (!ASSETS.some(asset => new URL(asset, scope).href === url.href)) return;
  event.respondWith(cachedAsset(request, url));
});
