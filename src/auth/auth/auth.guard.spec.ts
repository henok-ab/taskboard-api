import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  it('should be defined', () => {
    expect(new AuthGuard()).toBeDefined();
  });
});
/*  remember to:
Add a custom decorator (@CurrentUser())

Refactor AuthGuard to attach real user

Move AuthGuard to global scope*/