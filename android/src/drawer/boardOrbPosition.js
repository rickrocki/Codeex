// Coordinates are local to the inside of the rounded drawer, in dp.
const size = 56;
const initial = {x: 0.5, y: 0.775};
function bounds(width, height) {
  const inset = 10;
  const top = 92;
  const bottom = 89;
  if (width < size + 2 * inset || height < size + top + bottom) return null;
  return {width, height, minX: inset, maxX: width - inset - size, minY: top, maxY: height - bottom - size};
}
function clamp(box, x, y) {
  return {
    x: Math.max(box.minX, Math.min(box.maxX, x)),
    y: Math.max(box.minY, Math.min(box.maxY, y)),
  };
}
function position(box, anchor = initial) {
  return clamp(box, box.width * anchor.x - size / 2, box.height * anchor.y - size / 2);
}
function anchorFor(box, point) {
  return {x: (point.x + size / 2) / box.width, y: (point.y + size / 2) / box.height};
}
module.exports = {size, bounds, clamp, position, anchorFor};
