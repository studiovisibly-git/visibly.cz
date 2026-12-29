/** Model v mm. Šířka i viditelná výška jsou pevné, mění se jen spodní přídavek. */
export const rollupExample = { width: 850, height: 2000, strip: 100, maxOffset: 500, maxExtra: 300 } as const;

export function rollupProof(extra: string, offset: number) {
  const { height, strip, maxOffset, maxExtra } = rollupExample;
  if (!/^\d{1,3}$/.test(extra) || Number(extra) > maxExtra ||
      !Number.isInteger(offset) || offset < 0 || offset > maxOffset) return null;
  const length = height + Number(extra);
  // Odstup měříme od spodního okraje souboru po spodní hranu proužku.
  const gap = offset - Number(extra);
  return {
    length, gap,
    top: length - offset - strip,
    hidden: Math.max(0, Math.min(strip, -gap)),
  };
}
