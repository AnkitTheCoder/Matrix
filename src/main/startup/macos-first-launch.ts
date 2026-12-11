import { app, BrowserWindow } from 'electron'
import { access, mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

/** A plain Finder launch shows a local welcome before starting any account or workspace services. */
export function showFirstMacLaunch(): boolean {
  if (
    process.platform !== 'darwin' ||
    !app.isPackaged ||
    process.argv.slice(1).some((arg) => !arg.startsWith('-psn_')) ||
    process.env.ORCA_BACKGROUND_LAUNCH === '1' ||
    process.env.ORCA_GENERATE_COMPILE_CACHE === '1'
  ) {
    return false
  }

  const profile = app.getPath('userData')
  const consent = join(profile, 'matrix-workspace-enabled')
  if (!app.requestSingleInstanceLock()) {
    app.quit()
    return true
  }

  // Only this credential-free process uses a mock keychain. The workspace starts
  // in a fresh process with its normal secure storage and its original profile.
  const args = process.argv.slice(1)
  app.commandLine.appendSwitch('use-mock-keychain')
  const openWorkspace = (): void => {
    app.relaunch({ args: ['--matrix-open-workspace', ...args] })
    app.quit()
  }

  let window: BrowserWindow | undefined
  const focus = (): void => {
    window?.show()
    window?.focus()
  }
  app.on('activate', focus)
  app.on('second-instance', focus)
  // Preserve documents and pairing links delivered while the welcome screen is open.
  const queueOpen = (event: Electron.Event, value: string): void => {
    event.preventDefault()
    if (!value.startsWith('-')) {
      args.push(value)
    }
  }
  app.on('open-url', queueOpen)
  app.on('open-file', queueOpen)
  void app.whenReady().then(async () => {
    try {
      await access(consent)
      openWorkspace()
      return
    } catch (error) {
      if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) {
        console.warn('[welcome] Cannot check saved workspace preference', error)
      }
    }
    window = new BrowserWindow({
      title: 'Matrix',
      width: 760,
      height: 520,
      show: false,
      backgroundColor: '#101411',
      webPreferences: {
        partition: 'matrix-welcome',
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false
      }
    })
    window.on('closed', () => app.quit())
    window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
    const start = 'https://matrix.invalid/start'
    window.webContents.on('will-navigate', async (event, url) => {
      event.preventDefault()
      if (url !== start) {
        return
      }
      await mkdir(profile, { recursive: true })
      await writeFile(consent, '', { mode: 0o600 })
      openWorkspace()
    })
    const html = `<!doctype html><html lang="en"><meta charset="utf-8">
      <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'">
      <title>Matrix</title><style>
      :root{color-scheme:dark;font:16px -apple-system,BlinkMacSystemFont,sans-serif;color:#f3f7f4;background:#101411}
      body{margin:0;min-height:100vh;display:grid;place-items:center}main{width:min(440px,80vw)}
      svg{width:68px;height:68px;color:#bdf8cc}h1{font-size:40px;letter-spacing:-1.5px;margin:18px 0 12px}
      p{color:#b4beb7;line-height:1.55}a{display:inline-block;background:#bdf8cc;color:#142218;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:9px;margin-top:12px}
      </style><main><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M2 20V4h4v4h4v4h4V8h4V4h4v16h-4v-8h-4v4h-4v-4H6v8Z"/></svg><h1>Welcome to Matrix</h1>
      <p>Open your workspace to use coding agents, terminals, and chat. macOS may ask for Keychain permission when Matrix starts its workspace services.</p>
      <a href="${start}">Open workspace</a></main></html>`
    await window.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`)
    focus()
  })
  return true
}
