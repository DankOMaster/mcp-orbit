# Frequently asked questions

## What is mcp-orbit?

mcp-orbit is a self-hosted MCP gateway. It puts your MCP servers behind one endpoint and a small set of tools, so each server does not fill your context window with its own tool definitions.

## Which clients does it work with?

The README lists Claude Code, Cursor, VS Code and Claude Desktop. Follow the client setup guide in `docs/` for the client you use, because the configuration format differs between them.

## How do I run it?

Follow the quick start in the README. The repository includes a `Dockerfile` and `docker-compose.yaml` for a container based setup, as well as the Node.js project files for running from source.

## How are access and tokens handled?

mcp-orbit supports OAuth, groups and expiring tokens, with an activity log for reviewing use. See the documentation in `docs/` for how to configure each of these, and never share a live token in an issue or screenshot.

## A server does not appear in my client. What should I check?

Confirm that the gateway is running, that the client points at the gateway endpoint rather than an individual server and that your token has not expired. Restart the client after changing its MCP configuration.

## Where should I report a bug?

Open a GitHub issue with your operating system, how you run mcp-orbit, the client you use and the relevant log output. Remove tokens, keys and private server details before posting.

## How can I contribute?

Read `CONTRIBUTING.md` first. Keep pull requests focused, explain how you tested the change and link the related issue where there is one.
