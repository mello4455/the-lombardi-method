/* Single dispatch: reads ?id= from the address and renders that post. */

(function () {
  'use strict';

  var container = document.getElementById('post');
  var nav = document.getElementById('post-nav');
  if (!container || typeof POSTS === 'undefined' || !POSTS.length) return;

  var wanted = null;
  try {
    wanted = new URLSearchParams(window.location.search).get('id');
  } catch (err) {
    wanted = null;
  }

  var index = 0;
  for (var i = 0; i < POSTS.length; i++) {
    if (POSTS[i].id === wanted) {
      index = i;
      break;
    }
  }

  var post = POSTS[index];
  document.title = post.title + ' — The Lombardi Method';

  container.innerHTML =
    '<div class="shell post-head">' +
      '<p class="label label--rust">Dispatches · ' + post.kicker + '</p>' +
      '<h1>' + post.title + '</h1>' +
      '<div class="post-meta">' +
        '<span>' + post.date + '</span>' +
        '<span>' + post.read + ' read</span>' +
        '<span>From the notebook</span>' +
      '</div>' +
    '</div>' +
    '<div class="shell">' +
      '<article class="post-body">' + post.body + '</article>' +
    '</div>';

  if (nav) {
    var parts = [];
    if (index > 0) {
      var previous = POSTS[index - 1];
      parts.push('<a href="post.html?id=' + encodeURIComponent(previous.id) + '">← ' + previous.title + '</a>');
    } else {
      parts.push('<span></span>');
    }
    if (index < POSTS.length - 1) {
      var next = POSTS[index + 1];
      parts.push('<a href="post.html?id=' + encodeURIComponent(next.id) + '" style="text-align:right;">' + next.title + ' →</a>');
    }
    nav.innerHTML = parts.join('');
  }
})();
