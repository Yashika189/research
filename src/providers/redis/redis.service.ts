import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { createClient } from "redis";
import { NODE_ENV, TOKEN_TYPE } from "src/common/constants";

export type RedisClientType = ReturnType<typeof createClient>;
@Injectable()
export class RedisService {
  private readonly logger = new Logger(RedisService.name);
  protected redisClient;
  constructor(private configService: ConfigService) {}

  async connectToRedis() {
    try {
      const redisHost = this.configService.get<string>("REDIS.HOST");
      const redisPort = this.configService.get<number>("REDIS.PORT");
      const env = process.env.NODE_ENV;
      const isProduction =
        env === NODE_ENV.PROD ||
        env === NODE_ENV.PREPROD ||
        env === NODE_ENV.PRODUCTION;
      this.redisClient = createClient({
        socket: {
          host: redisHost,
          port: redisPort,
          tls: isProduction,
        },
      });

      await this.redisClient.connect();

      this.redisClient.on("ready", () => {
        this.logger.debug("Redis client connected to server.");
      });

      this.redisClient.on("connect", () => {
        this.logger.debug("Redis client connected.");
      });

      this.redisClient.on("error", (err) => {
        this.logger.error(`Redis error: ${err}`);
      });
      this.logger.debug("Connection to redis successfully!");
    } catch (error) {
      this.logger.error("Redis ERROR.", error);
    }
  }

  async disconnect(): Promise<void> {
    if (this.redisClient) {
      await this.redisClient.quit();
      this.logger.warn("Redis client disconnected.");
    }
  }

  async set<T>(
    key: string,
    value: T,
    ttl?: number,
    parse?: boolean,
  ): Promise<string> {
    try {
      if (parse) {
        value = JSON.stringify(value) as any;
      }
      if (ttl) {
        return await this.redisClient.set(key, value, {
          EX: ttl, // TTL in seconds
        });
      } 
        return await this.redisClient.set(key, value);
      
    } catch (error) {
      console.error("Redis SET error:", { key, error });
      throw error;
    }
  }

  async get<T>(key: string, parse?: boolean): Promise<T> {
    try {
      if (parse) {
        return JSON.parse((await this.redisClient.get(key)) || "{}");
      }
      return await this.redisClient.get(key);
    } catch (error) {
      console.error("Redis GET error:", error);
      throw error;
    }
  }

  async getAllKeys(pattern: string): Promise<string[]> {
    try {
      const keys = await this.redisClient.keys(pattern);
      return keys;
    } catch (error) {
      console.error("Redis KEYS error:", { pattern, error });
      throw error;
    }
  }

  async del(key: string) {
    try {
      return await this.redisClient.del(key);
    } catch (error) {
      console.error("Redis DEL error:", { key, error });
      throw error;
    }
  }

  async exists(key: string) {
    try {
      return await this.redisClient.exists(key);
    } catch (error) {
      console.error("Redis EXISTS error:", { key, error });
      throw error;
    }
  }

  async incr(key: string) {
    try {
      return await this.redisClient.incr(key);
    } catch (error) {
      console.error("Redis INCR error:", { key, error });
      throw error;
    }
  }

  async expire(key: string, seconds: number) {
    try {
      return await this.redisClient.expire(key, seconds);
    } catch (error) {
      console.error("Redis EXPIRE error:", { key, seconds, error });
      throw error;
    }
  }

  /** SET with EX — string payload (e.g. JSON). */
  async setEx(key: string, value: string, ttlSeconds: number) {
    return this.set(key, value, ttlSeconds);
  }

  static getKey(data: { email?: string }, type: string) {
    const { email } = data;
    let key: string;
    switch (type) {
      case "USER":
        key = `USER_${email}`;
        break;
      case "OTP_VERIFY":
      case "ATTEMPTS":
        key = `${email}_${TOKEN_TYPE.OTP_VERIFY}_${type}`;
        break;
    }
    return key;
  }
}
