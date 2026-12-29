"use client";

import { useState, type SyntheticEvent } from "react";

// Rozepsané datum může mít stále hodnotu "" a nezavolá onChange.
// Při úpravě jednotlivých částí šipkami ověříme i stav nativního pole.
export function useDateValidity() {
  const [incompleteDate, setIncompleteDate] = useState(false);
  const [dateKey, setDateKey] = useState(0);

  function resetDate() {
    setIncompleteDate(false);
    // Nový element smaže i rozepsanou část, kterou samotné value="" nezmění.
    setDateKey(key => key + 1);
  }

  function check(event: SyntheticEvent<HTMLInputElement>) {
    setIncompleteDate(event.currentTarget.validity.badInput);
  }

  return { incompleteDate, resetDate, dateKey, dateProps: { onInput: check, onKeyUp: check, onBlur: check } };
}
