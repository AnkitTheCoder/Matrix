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

## License

Matrix includes Orca under the [MIT License](LICENSE).
