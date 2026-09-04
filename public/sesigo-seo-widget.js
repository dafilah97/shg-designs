/**
 * SESIGO SEO embed widget.
 * Usage (paste once into any page on the customer's site):
 *
 *   <div id="sesigo-seo-blog" data-site="YOUR_API_KEY"></div>
 *   <script src="https://sesigohivegroup.co.bw/sesigo-seo-widget.js" async></script>
 *
 * Renders the site's published AI-generated posts client-side. Works on
 * any platform (WordPress, Wix, Squarespace, static HTML) — no CMS
 * integration required. Scoped styles avoid clashing with the host page.
 */
(function () {
  'use strict';

  var currentScript = document.currentScript;
  var apiOrigin = currentScript ? new URL(currentScript.src).origin : '';

  // Anonymous, per-browser id used only to count unique visitors on the
  // dashboard's Performance section — no personal data involved.
  function getVisitorId() {
    try {
      var id = localStorage.getItem('sesigo_seo_vid');
      if (!id) {
        id = 'v_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem('sesigo_seo_vid', id);
      }
      return id;
    } catch (e) {
      return null;
    }
  }

  function trackEvent(payload) {
    if (!apiOrigin) return;
    try {
      var body = JSON.stringify(payload);
      var url = apiOrigin + '/api/sesigo-seo/v1/events';
      if (navigator.sendBeacon) {
        navigator.sendBeacon(url, new Blob([body], { type: 'application/json' }));
      } else {
        fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true }).catch(function () {});
      }
    } catch (e) {}
  }

  function injectStyles() {
    if (document.getElementById('sesigo-seo-widget-styles')) return;
    var style = document.createElement('style');
    style.id = 'sesigo-seo-widget-styles';
    style.textContent =
      '.sesigo-seo-widget{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;max-width:800px;margin:0 auto}' +
      '.sesigo-seo-post{border:1px solid #e5e5e5;border-radius:12px;padding:20px 24px;margin-bottom:16px;cursor:pointer;transition:box-shadow .15s ease}' +
      '.sesigo-seo-post:hover{box-shadow:0 4px 16px rgba(0,0,0,.08)}' +
      '.sesigo-seo-post-category{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#b45309;margin-bottom:8px}' +
      '.sesigo-seo-post-title{font-size:19px;font-weight:700;color:#111;margin:0 0 8px}' +
      '.sesigo-seo-post-desc{font-size:14px;line-height:1.6;color:#555;margin:0}' +
      '.sesigo-seo-post-body{font-size:15px;line-height:1.7;color:#333;margin-top:16px;display:none}' +
      '.sesigo-seo-post-body.open{display:block}' +
      '.sesigo-seo-post-link{display:inline-block;font-size:13px;font-weight:600;color:#b45309;text-decoration:none;margin-top:12px}' +
      '.sesigo-seo-post-link:hover{text-decoration:underline}' +
      '.sesigo-seo-post-body h2{font-size:18px;margin:20px 0 8px}' +
      '.sesigo-seo-post-body p{margin:0 0 12px}' +
      '.sesigo-seo-empty{color:#888;font-size:14px;padding:20px 0}' +
      '.sesigo-seo-credit{font-size:11px;color:#aaa;text-align:right;margin-top:8px}' +
      '.sesigo-seo-credit a{color:#aaa}';
    document.head.appendChild(style);
  }

  function renderPosts(container, posts, apiKey) {
    container.innerHTML = '';
    container.className = (container.className + ' sesigo-seo-widget').trim();

    if (!posts.length) {
      var empty = document.createElement('div');
      empty.className = 'sesigo-seo-empty';
      empty.textContent = 'New articles are on the way — check back soon.';
      container.appendChild(empty);
      return;
    }

    posts.forEach(function (post) {
      var card = document.createElement('div');
      card.className = 'sesigo-seo-post';

      var category = document.createElement('span');
      category.className = 'sesigo-seo-post-category';
      category.textContent = post.category || '';

      var title = document.createElement('h3');
      title.className = 'sesigo-seo-post-title';
      title.textContent = post.title;

      var desc = document.createElement('p');
      desc.className = 'sesigo-seo-post-desc';
      desc.textContent = post.description;

      var body = document.createElement('div');
      body.className = 'sesigo-seo-post-body';
      // content_html comes from our own API, already sanitized server-side
      // at generation time (script tags, style tags, and event handler
      // attributes are stripped before it's ever stored).
      body.innerHTML = post.content_html;

      var readMore = document.createElement('a');
      readMore.className = 'sesigo-seo-post-link';
      readMore.href = apiOrigin + '/sesigo-seo/p/' + encodeURIComponent(apiKey) + '/' + encodeURIComponent(post.slug);
      readMore.target = '_blank';
      readMore.rel = 'noopener';
      readMore.textContent = 'Read full article →';
      // Distinct href, own click target — stopPropagation keeps the card's
      // expand-toggle from also firing when this link is what was clicked.
      readMore.addEventListener('click', function (e) {
        e.stopPropagation();
        trackEvent({ key: apiKey, event_type: 'click', post_id: post.id, visitor_id: getVisitorId() });
      });

      card.appendChild(category);
      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(body);
      card.appendChild(readMore);

      card.addEventListener('click', function () {
        body.classList.toggle('open');
      });

      container.appendChild(card);
    });

    var credit = document.createElement('div');
    credit.className = 'sesigo-seo-credit';
    credit.innerHTML = 'Powered by <a href="https://sesigohivegroup.co.bw/sesigo-seo" target="_blank" rel="noopener">SESIGO SEO</a>';
    container.appendChild(credit);

    // One batched impression event for every post shown, rather than one
    // request per card.
    trackEvent({
      key: apiKey,
      event_type: 'impression',
      post_ids: posts.map(function (p) { return p.id; }),
      visitor_id: getVisitorId(),
    });
  }

  function init() {
    injectStyles();
    var targets = document.querySelectorAll('[data-site]');
    targets.forEach(function (el) {
      var apiKey = el.getAttribute('data-site');
      if (!apiKey || !apiOrigin) return;

      el.innerHTML = '<div class="sesigo-seo-empty">Loading…</div>';

      fetch(apiOrigin + '/api/sesigo-seo/v1/posts?key=' + encodeURIComponent(apiKey))
        .then(function (res) { return res.json(); })
        .then(function (data) { renderPosts(el, data.posts || [], apiKey); })
        .catch(function () {
          el.innerHTML = '<div class="sesigo-seo-empty">Couldn\'t load articles right now.</div>';
        });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
