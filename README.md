# lazyverilog-lsp (npm)

Runs the latest [LazyVerilog](https://github.com/lazyverilog/LazyVerilog) SystemVerilog language
server over stdio. On first use it downloads the server for your platform from the latest GitHub
release, checks it against the SHA-256 digest GitHub records for that asset, and caches it.

```bash
npx -y lazyverilog-lsp            # an LSP server on stdin/stdout
npx -y lazyverilog-lsp --version
```

This package only installs and starts the server. Editors and agents that want it:

- **Claude Code:** the [`lazyverilog-lsp` plugin](https://github.com/lazyverilog/claude-plugins).
- **Other MCP clients:** [lazyverilog-mcp](https://github.com/lazyverilog/lazyverilog-mcp).
- **Neovim / VS Code:** use the LazyVerilog plugins; they manage the server themselves.

## Details

- Platforms: Linux x64/arm64 (static builds), macOS x64/arm64, Windows x64. Node 20 or newer.
- Cache: `$XDG_CACHE_HOME/lazyverilog-mcp`, else `%LOCALAPPDATA%\lazyverilog-mcp` on Windows, else
  `~/.cache/lazyverilog-mcp`. Shared with lazyverilog-mcp, so the two never download the same server twice.
- Each start checks the latest release tag. Offline, it runs the newest cached server.
- The digest comes from the GitHub REST API (`GITHUB_TOKEN`/`GH_TOKEN` is sent when set). When the
  API refuses (60 requests an hour per IP without a token), it is read from the release page.
- Progress and errors go to stderr; stdout carries only the language server's messages.

## License

MIT
