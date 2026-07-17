import { RestrictedWord } from './restricted-word';

describe('RestrictedWord', () => {
  it('should create an instance', () => {
    const directive = new RestrictedWord();
    expect(directive).toBeTruthy();
  });
});
