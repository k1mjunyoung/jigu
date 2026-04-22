export function calcRevalidate() {
  const now = new Date();
  const seconds = now.getMinutes() * 60 + now.getSeconds();
  const nextFiveMark = Math.ceil(seconds / 300) * 300;
  return nextFiveMark - seconds || 300;
}
