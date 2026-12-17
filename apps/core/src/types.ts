import type { StandardSchemaV1 } from '@standard-schema/spec'

export type EnvOptions = {
  source: Readonly<Record<string, string | undefined>>
  emptyStringAsUndefined: boolean
  coerce: boolean
  onError: (error: Error) => void
}

export type EnvSchema = Record<string, StandardSchemaV1>

export type InferEnv<T extends EnvSchema> = {
  readonly [K in keyof T]: StandardSchemaV1.InferOutput<T[K]>
}
