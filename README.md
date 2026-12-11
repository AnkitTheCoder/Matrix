# Matrix

<img src="resources/build/icon.png" alt="Matrix" width="64">

Matrix is a fork of [Orca](https://github.com/stablyai/orca). It provides a desktop IDE for coding agents, a web client, and an Expo mobile companion. You can work in terminals or chat and connect a client to a running server.

## Run from source

Install the prerequisites in the [development guide](.github/CONTRIBUTING.md), then run these commands from the checkout.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

For the browser client, run `pnpm dev:web`. The [mobile development guide](mobile/README.md) covers the Expo client. Android push notifications require a Firebase Android app registered to `com.ankitthecoder.matrix.mobile`. Set `MATRIX_GOOGLE_SERVICES_FILE` to its configuration file before generating the native project.

This fork retains the `orca` CLI, `orca://` pairing links, and Orca service integrations. The [upstream documentation](https://orca.dev/docs) describes those features. Matrix builds use the fork’s release feeds.

## First launch on macOS

Opening Matrix from Finder shows a welcome window before workspace services start. Choose **Open workspace** to enable the workspace on this Mac. Matrix remembers the choice. The welcome window uses an in-memory browser session. Workspace credentials use the normal macOS Keychain.

## Cursor usage on macOS

Matrix skips the macOS Keychain when checking Cursor usage by default. To let it read Cursor’s stored login, quit Matrix and launch it with `open --env MATRIX_ALLOW_CURSOR_KEYCHAIN=1 -a Matrix`. This setting applies to that launch. macOS may ask for permission. Matrix’s own Safe Storage item has a separate permission.

## License

Matrix includes Orca under the [MIT License](LICENSE).
