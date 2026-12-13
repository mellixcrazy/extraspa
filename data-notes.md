# Lazy data and shader integration

Implemented 15 November 2026. These files are prepared for parent integration; index.html, app.js, content.js, content-data.js and photo-data.js were not edited by this task. No browser or network services used. Source business text/HTML remains unfiltered and unchanged; the parent owns cleaning and rendering.

## Integration

1. Replace eager content-data.js and photo-data.js tags with core-data.js followed by data-loader.js, before content.js/app.js. Keep the original full exports on disk for rebuilds, but do not load them with the core exports.
2. Replace the eager shader.js tag with lazy-water.js before app.js. shader.js is now an optional engine bundle and only registers `window.ExtraWaterEngine`; the facade remains `window.ExtraWater` with async `mount()` and synchronous `destroy()`.
3. Parent route handler: destroy old effects, increment its route generation, await `ExtraData.prepare(path)`, check generation, then render and mount effects. Handle rejected preparation in the parent and allow route retry. The loader intentionally does not own route generation or prevent old requests from filling the shared cache.
4. If the parent canonicalizes routes beyond prepare's aliases, await `ExtraData.loadPages(keys)` before rendering those pages. `loadCommon()`, `loadReviews()` and `loadPhotos()` are also public and awaitable. Do not load all pages on startup.
5. Before photo data loads, venue teasers must use `g.count` instead of `g.photos.length`, and the shared teaser must use `ExtraPhotos.sharedCount` instead of `shared.length`. Empty `localMap`, `identity`, and `variants` preserve current indexing compatibility, but all actual entries are deferred. Covers and home/story/about images remain available immediately. Any UI needing full photo provenance, variants or albums must await loadPhotos().
6. Serve these files over the same HTTP origin. Fetch URLs and shader.js resolve relative to their script URL, including deployment in a subdirectory. No external APIs or dependency installation required.

## Data contract

- `ExtraSource` keeps every source top-level field, full products/categories, and complete page metadata (including status, title, heading, URL, ID, and any source dates). Every initial page has `records: []`; `common: []`; review summary metadata stays available, with an empty review list until loaded.
- `ExtraDataManifest` maps source keys to deterministic SHA-256-based `data/page-<hash>.json` files. Each file is exactly that source page's records array. Missing/404 page metadata remains intact; its chunk is retained too.
- common.json is the exact common array; reviews.json is the complete reviews object; photos.json is the complete original ExtraPhotos object, including localMap/identity/variants. Nothing is sanitized or removed from the complete sources.
- Loading updates the original ExtraSource and ExtraPhotos objects, existing page objects and gallery objects in place. Consumers must read `.records`/`.photos` after awaiting preparation; initially empty arrays themselves are replaced.
- Successful and in-flight loads share cached promises. HTTP, fetch, JSON or apply failures evict the promise and reject, so a later call retries. `loadPages()` accepts one key or an array and safely ignores unknown keys. Malformed URL encoding does not throw.

Route preparation (also applied to `page/<encoded key>` aliases):

| Route/key | Loaded data |
| --- | --- |
| empty/home/catalog/explore | No lazy page data |
| about/aboutus | aboutus |
| salons | aboutus + common |
| conditions | post + answers + common |
| certificate/certificateforthesum/sertifikat-na-summu | all three certificate pages + common |
| delivery/post | post + common |
| help/answers | answers |
| page/encoded-key | decoded source page |
| feedback | feedback + reviews |
| network-photos or gallery key | photos + gallery page if present + aboutus + common |
| service/id, program/legacy | product URL's source page + common for conditions |

The original `home` page remains available via explicit `loadPages(['home'])` for a parent needing it; ordinary home preparation loads none. Legacy program IDs: love, paradise, restore, arabian, coast. Encoded nested page keys, hash-prefixed routes and query strings are supported.

## Shader contract

The facade requests shader.js through one asynchronous script tag only when a connected current `[data-water]` canvas exists, reduced motion is off, and navigator.gpu exists. Script failures can be retried. Both facade and engine reject stale mounts through generation checks; stale initialized shader instances are destroyed. A WebGPU adapter may still be unavailable: the engine preserves the static fallback on initialization failure.

User pause uses `sessionStorage['extraspa-water-paused']` and an in-memory fallback if storage is denied. It survives destroy/mount and reloads in the same tab session. Pausing calls instance.pause() without hiding the canvas; the current frame remains visible. Automatic visibility/intersection pauses do not change the user's preference. Reduced-motion changes destroy the current effect and retain the fallback; disabling reduced motion can lazily mount the engine through the facade. No shader telemetry.

## Raw UTF-8 byte counts

These are uncompressed file sizes, not measured transfer or parse timings.

| File | Bytes |
| --- | ---: |
| Original content-data.js | 4,320,979 |
| Original photo-data.js | 628,090 |
| core-data.js | 298,829 |
| data-loader.js | 3,794 |
| lazy-water.js | 1,878 |
| Deferred shader.js | 2,628,661 |
| Shader source | 2,794 |
| Deferred page chunks total (203) | 3,868,464 |
| Deferred common.json | 21,720 |
| Deferred reviews.json | 154,686 |
| Deferred photos.json | 628,070 |

Eager data pair: 4,949,069 bytes. Replacement core + both facades: 304,501 bytes (93.85% smaller); an additional 2,628,661-byte shader bundle is deferred on routes without a qualifying canvas. This comparison excludes unchanged app/style/assets and does not claim total page transfer savings. A qualifying water canvas still loads the shader; gallery routes additionally load photos.json.

## Rebuild and validation

Run from the project root:

```sh
node work/rebuild-v7/build-data.cjs
cp outputs/extraspa/shader-source.js work/build/shader-entry.js
work/build/node_modules/.bin/esbuild work/build/shader-entry.js --bundle --minify --format=iife --target=es2020 --outfile=outputs/extraspa/shader.js
node work/rebuild-v7/test-data.cjs
node work/rebuild-v7/test-shader.cjs
```

Existing local esbuild and shaders packages only. build-data.cjs does not rewrite either full data source. Generated count/size report: work/rebuild-v7/data-build-report.json.

Passed exact deep reconstruction against both complete original exports: 203 pages, 1,741 records, 20,459 page lines, 19 common records, 79 products, 115 editions, 80 reviews; 344 gallery photos plus 4 shared = 348. Gallery counts: Tipanova 86, Grand 55, Pushkarskaya 42, Rodeo 41, VO 45, Leo 24, Murino 36, Lisiy Nos 15. Photo identities, order, dimensions, provenance, maps and variants match the originals exactly after hydration.

Passed all route aliases, all 79 service routes, five legacy program routes, encoded nested keys, malformed encoding, concurrent request deduplication, failure/retry for every resource type, and zero lazy requests for home/catalog/explore. Mock shader lifecycle tests passed conditional loading, shared script load, retry, stale mount guards, paused visible canvas, session/remount preference and reduced-motion fallback. JavaScript syntax checks passed. No browser or actual GPU rendering was run in this scoped task; the parent must verify real rendering after integration.
