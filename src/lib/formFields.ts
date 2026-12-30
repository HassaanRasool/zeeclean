export const readField = (form: HTMLFormElement, id: string) => {
  const field = form.elements.namedItem(id);
  return field instanceof HTMLInputElement || field instanceof HTMLSelectElement ? field.value.trim() : '';
};
