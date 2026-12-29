# Dreamirror for DeepSeek Harness

An installable DeepSeek Harness (dsh) plugin for the Dreamirror remote MCP server. It registers:

- the `dreamirror` MCP server (`https://dreamirror.tv/api/mcp`)
- the `dreamirror-media` skill
- a credential reference named `DREAMIRROR_API_KEY`

## Requirements

- DeepSeek Harness `>=0.2.2-rc.5 <0.3.0` (the version targeted in this workspace)
- A Dreamirror site API key from <https://dreamirror.tv/#/api-key>

## Install

The plugin is a standard dsh bundle. Install it from the public GitHub repository:

```powershell
dsh plugin --profile web add github:icoolfa/dsh-dreamirror
```

Or from the dsh Plugins page, choose **Add plugin**, provide the repository URL, or select this package directory.

The package name is `dsh-dreamirror`. From a local checkout, use `dsh plugin --profile web add link:<absolute path>`.

## Install the skill separately

The same repository can be used as a skill source. Copy `skills/dreamirror-media` into the user skill directory:

```powershell
Copy-Item -Recurse -Force `
  .\skills\dreamirror-media `
  "$env:DSH_HOME\skills\dreamirror-media"
```

The skill is included in this repository at `skills/dreamirror-media`.

## Set the API key

The plugin deliberately does not contain a key. Configure a DSH credential reference named `DREAMIRROR_API_KEY`.

After installing and enabling the plugin, open **Settings → Dreamirror**, paste the site API key, and save. The settings page writes the key through DSH's credentials service and the MCP client reconnects automatically.

You can also configure the credential file manually. The default local credentials file is `$DSH_HOME/.credentials.yaml`:

```yaml
version: 1
refs:
  DREAMIRROR_API_KEY: vm_site_your_site_key_here
```

Alternative: start DeepSeek Harness with `DREAMIRROR_API_KEY` in its launch environment. The local credentials provider reads the stored value first and falls back to the launch environment.

Then restart/reload DeepSeek Harness if the plugin was already running. The MCP client enters `waiting-credentials` until the reference is available; it should reconnect automatically after the value is set.

## Verify

After enabling the plugin:

1. confirm the `dreamirror` server appears in DeepSeek Harness MCP/plugin status
2. confirm the six tools are available:

```text
dreamirror_list_models
dreamirror_generate_image
dreamirror_generate_video
dreamirror_get_task
dreamirror_cancel_task
dreamirror_get_balance
```

3. ask the Agent to generate a 16:9 image and then poll the task
4. use `wan3.0-video` for a low-cost video smoke test; avoid `HappyWan` while its upstream channel is underfunded

## Package contents

```text
package.json
index.js
client.js
cordis.patch.yml
icon.png
locale/zh.json
locale/en.json
docs/DETAIL.md
skills/dreamirror-media/SKILL.md
README.md
LICENSE
```

## Market listing

The community DSH market uses a configured index source. A self-contained index for this package is in `market/index.json`; it uses this public repository as the install source.

Index URL:

```text
https://raw.githubusercontent.com/icoolfa/dsh-dreamirror/main/market/index.json
```

Add it under **Plugins → Discover → Add index source**.

To submit a listing:

- make sure the public repository contains `package.json`, `index.js`, `client.js`, the bundle patch, skill, and license
- submit the public repository to a DSH plugin registry such as <https://www.dsh.so/submit/>
- submit the skill separately to a DSH skill catalog/repository if you want it discoverable without installing the plugin
- the repository also carries `skills/dreamirror-media/SKILL.md` for skill-directory installs

The package is MIT-licensed. The Dreamirror remote service and brand remain governed by Dreamirror's own terms.
