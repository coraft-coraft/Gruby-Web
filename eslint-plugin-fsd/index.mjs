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

const LAYER_NAMES = new Set(Object.keys(LAYER_ORDER))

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

function extractBaseName(filename) {
  let name = path.basename(filename)
  name = name.replace(/\.(stylex|test)\.[a-z]+$/, '')
  name = name.replace(/\.[a-z]+$/, '')
  return name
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

    'no-cross-page-import': makeRule((context, node, cur, imp) => {
      if (cur.layer === 'pages' && imp.layer === 'pages' && imp.slice && imp.slice !== cur.slice) {
        context.report({
          node,
          message: `[FSD] pages/${cur.slice} cannot import from pages/${imp.slice} (cross-slice).`,
        })
      }
    }),

    'valid-filename': {
      meta: { type: 'problem', schema: [] },
      create(context) {
        return {
          Program(node) {
            const filename = context.filename
            const rel = path.relative(SRC_ROOT, filename)
            if (rel.startsWith('..')) return

            const parts = rel.split(path.sep)
            const layer = parts[0]
            const segment = parts[1]
            const baseName = extractBaseName(filename)

            const dirs = parts.slice(0, -1)
            for (let i = 0; i < dirs.length; i++) {
              const dir = dirs[i]
              if (LAYER_NAMES.has(dir)) continue
              if (dirs.slice(0, i).includes('ui')) continue
              if (!/^[a-z]/.test(dir)) {
                context.report({
                  node,
                  message: `[FSD] 폴더명은 camelCase여야 해요: '${dir}'`,
                })
              }
            }

            if (layer === 'shared') {
              if (segment === 'ui') {
                if (baseName !== 'index' && !/^[A-Z]/.test(baseName)) {
                  context.report({
                    node,
                    message: `[FSD] shared/ui 파일명은 PascalCase여야 해요: '${baseName}'`,
                  })
                }
              } else if (segment === 'api' || segment === 'tokens') {
                if (!/^[a-z]/.test(baseName)) {
                  context.report({
                    node,
                    message: `[FSD] shared/${segment} 파일명은 camelCase여야 해요: '${baseName}'`,
                  })
                }
              }
            } else if (layer === 'pages') {
              if (baseName !== 'index') {
                context.report({
                  node,
                  message: `[FSD] pages 내 파일명은 'index'여야 해요: '${baseName}'`,
                })
              }
            }
          },
        }
      },
    },
  },
}
