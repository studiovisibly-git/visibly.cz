// Jedna sada uzavřených kontur pro pohyb nože, vybrání fólie i hotový polep.
// Souřadnice jsou v ploše 600 × 600, vedle nápisu zůstává místo na madlo.
const sun = Array.from({ length: 17 }, (_, i) => {
  const angle = (i - 8) * Math.PI / 18;
  function point(r: number, offset: number) {
    const x = 278 + Math.sin(angle) * r + Math.cos(angle) * offset;
    const y = 225 - Math.cos(angle) * r + Math.sin(angle) * offset;
    return x.toFixed(2) + " " + y.toFixed(2);
  }
  const tip = i % 2 ? 86 : 109;
  return `M${point(51, -2.2)}L${point(tip, -3)}L${point(tip, 3)}L${point(51, 2.2)}Z`;
});

export const sunrise = [
  ...sun,
  "M237 225a41 41 0 0 1 82 0Z",
  "M173 234H383V240H173Z",
  "M202 250H354V255H202Z",
  "M237 265H319V270H237Z",
];

export const lettering = [
  // R
  "M105 318H157C191 318 207 329 207 350C207 368 195 378 173 381C202 385 201 429 226 439V444C184 442 185 394 162 385Q158 383 146 384V413Q146 424 163 424V429H105V424Q120 424 120 413V334Q120 323 105 323Z",
  "M146 378H152C174 378 180 369 180 351C180 331 172 324 155 324H146Z",
  // á
  "M258 371Q258 354 245 354Q236 354 232 360C247 374 221 389 216 372C213 359 230 349 248 349Q281 349 281 375V415Q281 426 291 418L293 422C284 435 264 435 259 420C246 437 213 436 213 413C213 392 241 387 258 381Z",
  "M258 387C243 392 236 399 236 412C236 427 251 425 258 414Z",
  "M235 340L258 311Q265 302 272 309Q280 317 269 323L240 342Z",
  // n
  "M295 353L327 349V364Q338 349 354 349Q379 349 379 377V415Q379 424 389 425V429H346V425Q356 424 356 415V376C356 356 338 357 328 371V415Q328 424 338 425V429H294V425Q305 424 305 415V369Q305 358 295 358Z",
  // o
  "M434 349C490 349 490 431 434 431C378 431 378 349 434 349Z",
  "M434 354C411 354 411 426 434 426C457 426 457 354 434 354Z",
];

export const contours = [...sunrise, ...lettering];
export const logo = contours.join("");
