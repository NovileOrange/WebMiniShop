export const controlClass = (invalid: boolean, base = 'form-control') =>
  invalid ? `${base} is-invalid` : base;
