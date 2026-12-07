describe('cart', () => {
  it('adds items', () => {
    expect(add(1, 2)).toBe(3);
  });
  it('removes items', () => {
    expect(remove(3, 1)).toBe(2);
  });
});
