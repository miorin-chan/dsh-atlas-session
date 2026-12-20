import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import vm from 'node:vm'

const root = new URL('../', import.meta.url)
const read = (path: string) => readFile(new URL(path, root), 'utf8')

function parseInsertRows(patch: string) {
  const rows: Array<{ id: string; name: string }> = []
  let current: { id?: string; name?: string } | undefined
  for (const rawLine of patch.split(/\r?\n/u)) {
    const line = rawLine.trim()
    if (line === '' || line.startsWith('#') || line === '- insert:') continue
    const idMatch = line.match(/^- id:\s*(.+)$/u)
    if (idMatch) {
      if (current !== undefined) rows.push({ id: current.id ?? '', name: current.name ?? '' })
      current = { id: idMatch[1].replace(/^['"]|['"]$/gu, '') }
      continue
    }
    const nameMatch = line.match(/^name:\s*(.+)$/u)
    if (nameMatch && current !== undefined) {
      current.name = nameMatch[1].replace(/^['"]|['"]$/gu, '')
    }
  }
  if (current !== undefined) rows.push({ id: current.id ?? '', name: current.name ?? '' })
  return rows
}

test('declares member plugin rows in order plus the aggregate runtime row', async () => {
  const manifest = JSON.parse(await read('package.json'))
  assert.equal(manifest.name, '@miorin/dsh-atlas-session')
  assert.notEqual(manifest.private, true)
  assert.equal(manifest.exports['.'], './index.js')
  assert.equal(manifest.exports['./client'], './client.js')
  assert.deepEqual(manifest.dsh.bundle, { patch: './cordis.patch.yml' })
  assert.equal(manifest.dsh.aggregate.version, 1)
  assert.equal(manifest.dsh.aggregate.runtimeRowId, 'dsh-atlas-session')

  const rows = parseInsertRows(await read(manifest.dsh.bundle.patch))
  assert.ok(rows.length >= manifest.dsh.aggregate.plugins.length + 1)
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length)
  assert.deepEqual(rows.at(-1), { id: 'dsh-atlas-session', name: '@miorin/dsh-atlas-session' })
  const memberNames = rows.slice(0, -1).map(row => row.name.split('/').slice(0, 2).join('/'))
  const deduped = memberNames.filter((name, index) => index === 0 || memberNames[index - 1] !== name)
  assert.deepEqual(deduped, manifest.dsh.aggregate.plugins)
  assert.equal(deduped.length, 14)
  assert.equal(manifest.dependencies['@miorin/dsh-atlas-workspace'], undefined)
  assert.equal(manifest.dependencies['@miorin/dsh-workspace-switcher'], undefined)
  const mentionIndex = rows.findIndex(row => row.id === 'dsh-session-mention')
  assert.equal(rows[mentionIndex - 1]?.id, 'dsh-session-rewind')
  assert.equal(rows[mentionIndex + 1]?.id, 'dsh-archived-session-viewer')
  for (const [id, name] of [
    ['dsh-preset-switch', '@miorin/dsh-agent-preset-switch'],
    ['dsh-model-presets', '@miorin/dsh-model-presets'],
    ['dsh-session-unread', '@miorin/dsh-session-unread'],
    ['dsh-session-mention', '@miorin/dsh-session-mention'],
    ['dsh-archived-session-viewer', '@miorin/dsh-archived-session-viewer'],
    ['dsh-session-distill', '@miorin/dsh-session-distill'],
  ]) {
    assert.deepEqual(rows.filter(row => row.name === name), [{ id, name }])
    assert.equal(manifest.dsh.aggregate.defaults[name], true)
    assert.ok(manifest.dependencies[name])
  }
})

test('localized details match the viewer title and the number of members', async () => {
  const manifest = JSON.parse(await read('package.json'))
  const count = String(manifest.dsh.aggregate.plugins.length)
  for (const locale of ['de', 'en', 'es', 'fr', 'ja', 'pt', 'ru', 'zh']) {
    const { meta } = JSON.parse(await read(`locale/${locale}.json`))
    const viewer = JSON.parse(await read(import.meta.resolve(`@miorin/dsh-archived-session-viewer/locale/${locale}.json`)))
    const unread = JSON.parse(await read(import.meta.resolve(`@miorin/dsh-session-unread/locale/${locale}.json`)))
    const distill = JSON.parse(await read(import.meta.resolve(`@miorin/dsh-session-distill/locale/${locale}.json`)))
    assert.equal(meta.detail, `docs/DETAIL.${locale}.md`)
    const detail = await read(meta.detail)
    assert.ok(meta.description.includes(count), `${locale} description should list ${count} features`)
    assert.ok(detail.includes(count), `${locale} details should list ${count} features`)
    assert.ok(detail.includes(viewer.meta.title), `${locale} details should name ${viewer.meta.title}`)
    assert.ok(detail.includes(unread.meta.title), `${locale} details should name ${unread.meta.title}`)
    assert.ok(detail.includes(distill.meta.title), `${locale} details should name ${distill.meta.title}`)
  }
})

test('loads built index.js and client.js via ModuleLoader envelope', async () => {
  const hostMod = await import(new URL('index.js', root).href) as { name?: unknown; apply?: unknown }
  assert.equal(hostMod.name, '@miorin/dsh-atlas-session')
  assert.equal(typeof hostMod.apply, 'function')

  const clientCode = await read('client.js')
  let loaded: { id: string; factory: (req: (id: string) => unknown) => Record<string, unknown> } | undefined
  vm.runInNewContext(clientCode, {
    window: { __ModuleLoader__: { load(payload: typeof loaded) { loaded = payload } } },
  })
  assert.equal(loaded?.id, '@miorin/dsh-atlas-session')
  const mod = loaded!.factory(id => {
    if (id === 'react') {
      return {
        Fragment: Symbol('Fragment'),
        createElement: () => null,
        useEffect: () => {},
        useId: () => 'id',
        useRef: (v: unknown) => ({ current: v }),
        useState: (v: unknown) => [v, () => {}],
        useSyncExternalStore: (_sub: unknown, get: () => unknown) => get(),
      }
    }
    if (id === '@deepseek-ai/dsh-client-ui-primitives') {
      return {
        Button: () => null,
        IconChevronRightOutlineRegular: () => null,
        IconChevronsUpDownOutlineMedium: () => null,
        Modal: () => null,
        PluginArtworkSubagent: () => null,
        Switch: () => null,
        Tooltip: ({ children }: { children: unknown }) => children,
      }
    }
    throw new Error(`unexpected require: ${id}`)
  }) as { inject: readonly string[]; apply: (ctx: unknown) => void }
  assert.deepEqual([...mod.inject], ['locale', 'slots', 'remote', 'remote.pluginManager'])
  assert.equal(typeof mod.apply, 'function')
})
