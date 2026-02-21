/* Simple cookie-free lightbox v3 */
document.addEventListener('DOMContentLoaded', function() {
  // Create overlay elements
  var overlay = document.createElement('div');
  overlay.id = 'lightbox-overlay';

  var imgWrap = document.createElement('div');
  imgWrap.id = 'lightbox-wrap';

  var img = document.createElement('img');
  img.id = 'lightbox-img';

  var caption = document.createElement('p');
  caption.id = 'lightbox-caption';

  var closeBtn = document.createElement('span');
  closeBtn.id = 'lightbox-close';
  closeBtn.innerHTML = '&times;';

  imgWrap.appendChild(closeBtn);
  imgWrap.appendChild(img);
  imgWrap.appendChild(caption);
  overlay.appendChild(imgWrap);
  document.body.appendChild(overlay);

  function closeLightbox() {
    overlay.style.display = 'none';
    img.removeAttribute('src');
    document.body.style.overflow = '';
  }

  overlay.addEventListener('click', function(e) {
    if (e.target === overlay || e.target === closeBtn) {
      closeLightbox();
    }
  });

  closeBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    closeLightbox();
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeLightbox();
  });

  function openLightbox(src, captionText) {
    img.src = src;
    caption.textContent = captionText;
    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  // Strategy 1: Intercept clicks on <a> tags wrapping images (for chronik articles with link wrappers)
  var links = document.querySelectorAll('#inhalt_mitte .article-image a');
  for (var i = 0; i < links.length; i++) {
    var linkImg = links[i].querySelector('img');
    if (linkImg) {
      links[i].style.cursor = 'pointer';
      links[i].addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var fullSrc = this.getAttribute('href');
        var imgEl = this.querySelector('img');
        var alt = imgEl ? imgEl.alt : '';
        var parent = this.closest('.article-image');
        var cap = parent ? parent.querySelector('.image-caption') : null;
        openLightbox(fullSrc, cap ? cap.textContent : alt);
      });
    }
  }

  // Strategy 2: Handle images with data-full attribute (no wrapping link)
  var dataFullImgs = document.querySelectorAll('#inhalt_mitte .article-image img[data-full], #inhalt_mitte p img[data-full]');
  for (var j = 0; j < dataFullImgs.length; j++) {
    // Skip if already inside a handled <a> link
    if (dataFullImgs[j].closest('a')) continue;
    dataFullImgs[j].style.cursor = 'pointer';
    dataFullImgs[j].addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      var fullSrc = this.getAttribute('data-full');
      var parent = this.closest('.article-image');
      var cap = parent ? parent.querySelector('.image-caption') : null;
      openLightbox(fullSrc, cap ? cap.textContent : this.alt);
    });
  }

  // Strategy 3: Fallback - any remaining images without data-full or link wrapper
  var allImgs = document.querySelectorAll('#inhalt_mitte .article-image img, #inhalt_mitte p img');
  for (var k = 0; k < allImgs.length; k++) {
    if (allImgs[k].closest('a') || allImgs[k].getAttribute('data-full')) continue;
    allImgs[k].style.cursor = 'pointer';
    allImgs[k].addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      var parent = this.closest('.article-image');
      var cap = parent ? parent.querySelector('.image-caption') : null;
      openLightbox(this.src, cap ? cap.textContent : this.alt);
    });
  }
});
