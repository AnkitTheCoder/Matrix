import { afterEach, expect, it, vi } from 'vitest'
import { runAfterFirstWindowShown } from '../startup/main-window/first-window-deferral'
import { scheduleSecretProtectionGapReport } from './deferred-secret-protection-report'
import { reportSecretProtectionGap } from './secret-protection-report'

vi.mock('../startup/main-window/first-window-deferral', () => ({
  runAfterFirstWindowShown: vi.fn()
}))
vi.mock('./secret-protection-report', () => ({ reportSecretProtectionGap: vi.fn() }))

afterEach(() => {
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

it('keeps the macOS desktop diagnostic opt-in and leaves explicit checks available', () => {
  vi.spyOn(process, 'platform', 'get').mockReturnValue('darwin')
  const options = { dataFile: 'test-profile.json', deferUntilFirstWindow: true }
  scheduleSecretProtectionGapReport(options)
  expect(reportSecretProtectionGap).not.toHaveBeenCalled()
  expect(runAfterFirstWindowShown).not.toHaveBeenCalled()

  scheduleSecretProtectionGapReport({ ...options, force: true })
  const [report] = vi.mocked(runAfterFirstWindowShown).mock.calls[0]!
  report()
  expect(reportSecretProtectionGap).toHaveBeenCalledOnce()
})
