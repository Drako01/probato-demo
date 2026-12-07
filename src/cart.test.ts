describe('cart', () => {
  it.only('adds items', () => {
    expect(add(1, 2)).toBe(3);
  });
  it('removes items', () => {
    remove(3, 1);
  });
});
