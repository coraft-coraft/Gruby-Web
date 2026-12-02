import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SRC_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src')

const LAYER_ORDER = {
  shared: 0,
  entities: 1,
  features: 2,
  widgets: 3,
  routes: 4,
  pages: 4,
  app: 5,
}

function parseFsdPath(absolutePath) {
  const rel = path.relative(SRC_ROOT, absolutePath)
  if (rel.startsWith('..')) return null
  const parts = rel.split(path.sep)
  const layer = parts[0]
  return { layer, slice: parts[1], layerOrder: LAYER_ORDER[layer] ?? -1 }
}

function resolveImport(source, currentFile) {
  if (source.startsWith('@/')) return path.join(SRC_ROOT, source.slice(2))
  if (source.startsWith('.')) return path.resolve(path.dirname(currentFile), source)
  return null
}

function makeRule(check) {
  return {
    meta: { type: 'problem', schema: [] },
    create(context) {
      return {
        ImportDeclaration(node) {
          const resolved = resolveImport(node.source.value, context.filename)
          if (!resolved) return
          const cur = parseFsdPath(context.filename)
          const imp = parseFsdPath(resolved)
          if (!cur || !imp) return
          if (cur.layerOrder < 0 || imp.layerOrder < 0) return
          check(context, node, cur, imp)
        },
      }
    },
  }
}

export default {
  meta: { name: 'eslint-plugin-fsd' },
  rules: {
    'no-upper-layer-import': makeRule((context, node, cur, imp) => {
      if (imp.layerOrder > cur.layerOrder) {
        context.report({
          node,
          message: `[FSD] '${cur.layer}' layer cannot import from '${imp.layer}' layer (upper layer).`,
        })
      }
    }),

    'no-cross-slice-import': makeRule((context, node, cur, imp) => {
      if (cur.layer === 'features' && imp.layer === 'features' && imp.slice && imp.slice !== cur.slice) {
        context.report({
          node,
          message: `[FSD] features/${cur.slice} cannot import from features/${imp.slice} (cross-slice).`,
        })
      }
    }),

    'no-cross-entity-import': makeRule((context, node, cur, imp) => {
      if (cur.layer === 'entities' && imp.layer === 'entities' && imp.slice && imp.slice !== cur.slice) {
        context.report({
          node,
          message: `[FSD] entities/${cur.slice} cannot import from entities/${imp.slice} (cross-slice).`,
        })
      }
    }),

    'no-cross-widget-import': makeRule((context, node, cur, imp) => {
      if (cur.layer === 'widgets' && imp.layer === 'widgets' && imp.slice && imp.slice !== cur.slice) {
        context.report({
          node,
          message: `[FSD] widgets/${cur.slice} cannot import from widgets/${imp.slice} (cross-slice).`,
        })
      }
    }),
  },
}
