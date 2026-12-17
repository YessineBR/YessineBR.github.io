/* Pixelates the avatar: draws the photo cover-cropped into a tiny
   square canvas (72x72), and CSS `image-rendering: pixelated` on the
   canvas upscales it with nearest-neighbour into chunky pixels. */
(function () {
  var c = document.getElementById('avatar');
  if (!c) return;
  var SRC = 72; // source resolution — lower = chunkier pixels
  var img = new Image();
  img.onload = function () {
    c.width = SRC;
    c.height = SRC;
    var ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    var side = Math.min(img.naturalWidth, img.naturalHeight);
    var sx = (img.naturalWidth - side) / 2;
    var sy = (img.naturalHeight - side) * 0.3; // bias up: faces sit high
    ctx.drawImage(img, sx, sy, side, side, 0, 0, SRC, SRC);
  };
  img.src = c.getAttribute('data-src');
})();