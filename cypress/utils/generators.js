export const generators = {
  randomEmail() {
    return `test${Math.floor(Math.random() * 10000)}@example.com`;
  },

  randomCUIT() {
    return `${Math.floor(Math.random() * 89999999999) + 20000000000}`;
  },

  randomTelefono() {
    return `351${Math.floor(Math.random() * 8999999) + 1000000}`;
  }
};
