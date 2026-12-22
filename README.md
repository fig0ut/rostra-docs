# Rostra documentation

[Rostra](https://github.com/fig0ut/rostra) is an independent fork of sing-box.
This site builds on the [sing-box documentation](https://github.com/SagerNet/sing-box.sagernet.org).

- [Build from source](content/docs/installation/build-from-source.mdx)
- [Migrate from sing-box](content/docs/rostra-migration.mdx)
- [Configuration](content/docs/configuration/index.mdx)
  - [XHTTP](content/docs/configuration/shared/xhttp.mdx)
  - [VLESS encryption](content/docs/configuration/shared/vless-encryption.mdx)
  - [REALITY](content/docs/configuration/shared/tls.mdx#reality-fields)
  - [Outbound sets](content/docs/configuration/outbound-set/index.mdx)
  - [Load balancing](content/docs/configuration/outbound/loadbalance.mdx)

## Preview

Use Bun 1.4.5. From the documentation checkout, run

```sh
git submodule update --init rostra
bun install --frozen-lockfile
bun run dev
```

Open [the local preview](http://localhost:3000/). Run `bun run types:check`
and `bun run build` to check the site and generate the static files in `out/`.
Set `NEXT_PUBLIC_DOCS_URL` to the site's origin when building for a dedicated domain.
The site uses root-relative links.

## Branches

| Documentation | Rostra |
| --- | --- |
| `main` | `testing` |
| `dev/reality-hardening` | `dev/reality-hardening` |

Each branch pins a published Rostra commit. The build copies
`rostra/docs/schema.json` from that commit to `out/schema.json`.
Run `git submodule update --init rostra` after switching branches.

Edit English pages in `content/docs/` and Simplified Chinese pages in
`content/translations/`. Other translations follow upstream.

## Update the schema

The shallow checkout may track only `testing`. Fetch the branch specified in
`.gitmodules` to refresh the pin on either documentation branch.

```sh
ref=$(git config -f .gitmodules --get submodule.rostra.branch)
git -C rostra fetch --depth=1 --no-tags origin "$ref"
git -C rostra switch --detach FETCH_HEAD
git diff --submodule
```

After verifying the build, commit the updated `rostra` submodule pointer.
