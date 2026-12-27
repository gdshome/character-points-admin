# Character Points Admin

A SillyTavern extension with a server plugin. A page where an administrator sees every account's points in Character Rewards, and adds, sets or resets them.

## Install

You need access to the server and a SillyTavern administrator account. [Character Rewards](https://github.com/gdshome/character-rewards) 2.3.0 or later must be installed with its server plugin.

1. Put this repository in SillyTavern's `plugins` folder:

   ```
   git clone https://github.com/gdshome/character-points-admin plugins/character-points-admin
   ```

   Run it in SillyTavern's main folder. In the Docker container that is `/home/node/app`.
2. Server plugins must be on: `enableServerPlugins: true` in `config.yaml`, or `SILLYTAVERN_ENABLESERVERPLUGINS=true` as an environment variable.
3. Restart SillyTavern.
4. In SillyTavern, open **Extensions > Install extension**, paste this repository's address and choose **Install just for me**.

A plugin can do anything that SillyTavern can do on the server, so only install plugins you trust.

## Use

Open **Extensions > Character Points Admin**, or bookmark `/api/plugins/character-points-admin/manage`. Other accounts can't open it.

- To take points away, add a number below zero.
- Lowering points locks reward images again. Copies that are already in an account's gallery stay.

## Update

The plugin updates itself when SillyTavern restarts, unless `enableServerPluginsAutoUpdate` is `false`. Update the extension in **Extensions > Manage extensions**.

When you publish changes, raise the version in `manifest.json` (`version` and `js`) and in `package.json`, or caches may keep serving the old file.
