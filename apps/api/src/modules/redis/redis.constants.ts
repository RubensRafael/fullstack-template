export const REDIS_CLIENT = 'REDIS_CLIENT';

// Auth: single-use password reset token, keyed by the token itself.
type RedisPasswordResetTokenKey = `auth:reset-password:${string}`;
type RedisPasswordResetTokenValue = { userId: string };

// Auth: failed login attempt counter, keyed by email, used for rate limiting.
type RedisLoginAttemptsKey = `auth:login-attempts:${string}`;
type RedisLoginAttemptsValue = number;

export type RedisKeys = RedisPasswordResetTokenKey | RedisLoginAttemptsKey;

export type RedisValueMap = {
  [K in RedisKeys]: K extends RedisPasswordResetTokenKey
    ? RedisPasswordResetTokenValue
    : K extends RedisLoginAttemptsKey
      ? RedisLoginAttemptsValue
      : never;
};
