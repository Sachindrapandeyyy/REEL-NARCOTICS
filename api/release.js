// Keep previously shipped clients on their existing URLs. A signed release on the
// application repo can advance this feed without rebuilding the marketing site.
const bundled = require('../latest/update.json')
const repo = 'https://github.com/Sachindrapandeyyy/REEL-NARCOTICS-APPLICATION/releases'
const store = 'https://wrsps1etaszror9m.public.blob.vercel-storage.com/releases'
const feed = repo + '/latest/download/update.json'

function chooseRelease(remote) {
  if (remote?.schemaVersion !== 1 || remote.packageName !== bundled.packageName ||
      !Number.isSafeInteger(remote.versionCode) || remote.versionCode <= bundled.versionCode ||
      remote.versionCode > 2100000000 || typeof remote.versionName !== 'string' ||
      !/^\d+\.\d+\.\d+$/.test(remote.versionName) || !Array.isArray(remote.releaseNotes) ||
      !remote.releaseNotes.every(note => typeof note === 'string') ||
      !Number.isSafeInteger(remote.apk?.sizeBytes) || remote.apk.sizeBytes <= 0 ||
      !/^[a-f0-9]{64}$/i.test(remote.apk.sha256)) return bundled

  const version = remote.versionName
  const name = 'reel-narcotics-' + version + '.apk'
  const github = repo + '/download/v' + version + '/' + name
  const blob = store + '/' + version + '/' + name
  if (![github, blob].includes(remote.apk.url)) return bundled
  const apk = {url: remote.apk.url, sizeBytes: remote.apk.sizeBytes, sha256: remote.apk.sha256}
  if (apk.url !== github) apk.fallbackUrl = github
  return {...remote, apk}
}

async function currentRelease() {
  try {
    const result = await fetch(feed, {
      signal: AbortSignal.timeout(3500),
      headers: {'User-Agent': 'ReelNarcotics-Website', Accept: '*/*'}
    })
    if (result.ok) return chooseRelease(await result.json())
  } catch {
    // The bundled release stays available during GitHub and network outages.
  }
  return bundled
}

module.exports = async (request, response) => {
  if (!['HEAD', 'GET'].includes(request.method)) return response.status(405).end()
  const release = await currentRelease()
  response.setHeader('Access-Control-Allow-Origin', '*')
  response.setHeader('Cache-Control', 'public, max-age=0, must-revalidate')
  response.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=120, stale-while-revalidate=300')
  response.setHeader('X-Reel-Build', String(release.versionCode))
  if (request.query.download === 'apk') {
    response.setHeader('Location', release.apk.url)
    return response.status(307).end()
  }
  return response.status(200).json(release)
}
