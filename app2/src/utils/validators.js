export const required = (value) => (value ? undefined : 'Campo obrigatório');

export const isEmail = (value) =>
  value && /\S+@\S+\.\S+/.test(value) ? undefined : 'Informe um e-mail válido';

export const isCPF = (value) => {
  if (!value) return undefined;
  const digits = value.replace(/\D/g, '');
  return digits.length === 11 ? undefined : 'CPF deve conter 11 dígitos';
};

export const isCEP = (value) => {
  if (!value) return undefined;
  const digits = value.replace(/\D/g, '');
  return digits.length === 8 ? undefined : 'CEP deve conter 8 dígitos';
};
