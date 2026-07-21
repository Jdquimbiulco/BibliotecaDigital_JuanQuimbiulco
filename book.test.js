const { calculateFine, isValidBookCode } = require('./book');

describe('calculateFine', () => {
  test('debe calcular la multa correctamente para dias de retraso', () => {
    expect(calculateFine(5)).toBe(2.5);
  });

  test('debe devolver cero cuando no hay retraso', () => {
    expect(calculateFine(0)).toBe(0);
  });

  test('debe lanzar error si el número de dias es negativo', () => {
    expect(() => calculateFine(-1)).toThrow('daysLate must be a non-negative number');
  });
});

describe('isValidBookCode', () => {
  test('debe aceptar un código válido', () => {
    expect(isValidBookCode('CAS101')).toBe(true);
  });

  test('debe rechazar un código inválido', () => {
    expect(isValidBookCode('CAS10')).toBe(false);
  });

  test('debe rechazar un código vacío', () => {
    expect(isValidBookCode('')).toBe(false);
  });
});
