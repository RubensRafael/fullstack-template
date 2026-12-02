import { Inject, Injectable } from '@nestjs/common';
import type { RedisClientType } from 'redis';
import { REDIS_CLIENT, RedisKeys, RedisValueMap } from './redis.constants';

/**
 * Thin, typed wrapper over the node-redis client. Keys are constrained to
 * `RedisKeys` and object values are typed per-key via `RedisValueMap` — add a
 * new key/value pair in redis.constants.ts before using it here.
 * Use `set`/`get` for strings and `setObject`/`getObject` for JSON values.
 */
@Injectable()
export class RedisService {
  constructor(@Inject(REDIS_CLIENT) private readonly client: RedisClientType) {}

  set(key: RedisKeys, value: string, ttlSeconds?: number): Promise<unknown> {
    return this.client.set(
      key,
      value,
      ttlSeconds ? { EX: ttlSeconds } : undefined,
    );
  }

  get(key: RedisKeys): Promise<string | null> {
    return this.client.get(key);
  }

  setObject<K extends RedisKeys>(
    key: K,
    value: RedisValueMap[K],
    ttlSeconds?: number,
  ): Promise<unknown> {
    return this.client.set(
      key,
      JSON.stringify(value),
      ttlSeconds ? { EX: ttlSeconds } : undefined,
    );
  }

  async getObject<K extends RedisKeys>(
    key: K,
  ): Promise<RedisValueMap[K] | null> {
    const data = await this.client.get(key);
    return data ? (JSON.parse(data) as RedisValueMap[K]) : null;
  }

  incr(key: RedisKeys): Promise<number> {
    return this.client.incr(key);
  }

  expire(key: RedisKeys, ttlSeconds: number): Promise<unknown> {
    return this.client.expire(key, ttlSeconds);
  }

  del(key: RedisKeys): Promise<unknown> {
    return this.client.del(key);
  }

  async exists(key: RedisKeys): Promise<boolean> {
    return Boolean(await this.client.exists(key));
  }
}
