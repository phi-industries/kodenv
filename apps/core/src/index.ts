import type { StandardSchemaV1 } from '@standard-schema/spec'
import { SchemaError } from '@standard-schema/utils'
import consola from 'consola'

import type { EnvOptions, EnvSchema, InferEnv } from './types'
import { coerceString } from './utils'

const defaultEnvOptions: EnvOptions = {
  source: process.env,
  emptyStringAsUndefined: false,
  coerce: true,
  onError: (error) => {
    if (error instanceof SchemaError) {
      const keys = new Set(error.issues.map((issue) => issue.path?.[0]))
      const variables = Array.from(keys, (key) => `  • ${String(key)}`)

      consola.error(`Invalid environment variables:\n${variables.join('\n')}`)
    }
  },
}

const validate = (field: StandardSchemaV1, key: string, input: unknown) => {
  const result = field['~standard'].validate(input)
  if ('then' in result) {
    void Promise.resolve(result).catch(() => {})
    throw new TypeError(`createEnv() requires a synchronous schema for ${key}`)
  }
  return result
}

export const createEnv = <const T extends EnvSchema>(
  schema: T,
  options: Partial<EnvOptions> = {},
): InferEnv<T> => {
  const resolvedOptions: EnvOptions = { ...defaultEnvOptions, ...options }

  const entries: [string, unknown][] = []
  const issues: StandardSchemaV1.Issue[] = []

  for (const [key, field] of Object.entries<StandardSchemaV1>(schema)) {
    const raw = Object.prototype.hasOwnProperty.call(resolvedOptions.source, key)
      ? resolvedOptions.source[key]
      : undefined

    const input = resolvedOptions.emptyStringAsUndefined && raw === '' ? undefined : raw

    let result = validate(field, key, input)
    if (result.issues && resolvedOptions.coerce && typeof input === 'string') {
      const coerced = coerceString(input)
      if (coerced !== undefined) result = validate(field, key, coerced)
    }

    if (result.issues) {
      for (const issue of result.issues) {
        issues.push({ ...issue, path: [key, ...(issue.path ?? [])] })
      }
    } else {
      entries.push([key, result.value])
    }
  }

  if (issues.length > 0) {
    const error = new SchemaError(issues)
    resolvedOptions.onError(error)
    throw error
  }

  return Object.freeze(Object.fromEntries(entries)) as InferEnv<T>
}
