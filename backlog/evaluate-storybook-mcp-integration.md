---

## status: ready

# Verify the Storybook MCP agent connection

## Context

The repository has adopted `@storybook/addon-mcp`, registered it in Storybook, and enabled
`features.componentsManifest`. Manifest generation was verified by the static build. The accepted configuration and
its distinction from the CLI tools are recorded in
[Storybook configuration](../docs/agent-operating-charter/storybook-configuration.md#ai-agent-tools).

Connecting an agent and exercising the MCP endpoint were explicitly deferred. No end-to-end MCP tool access has been
verified, and installation alone does not establish it. Server and browser execution still require authorization.

## Outcome

- Configure the intended agent client for the authorized local Storybook `/mcp` endpoint and port.
- Verify component documentation discovery, representative prop information, story guidance, previews, and a focused
  interaction/accessibility test through the available tools.
- Add only instructions justified by that evaluation, preserving explicit execution scope. Keep client-specific
  configuration in its appropriate scope without adding personal paths to shared files.

## Next step

When agent integration is requested, authorize the required server/test scope, connect the client using the official
setup, and query one documented component before evaluating preview and test tools. Do not reinstall the addon or
repeat the already accepted adoption decision.

## References

- [Storybook MCP server](https://storybook.js.org/docs/ai/mcp/overview)
- [Storybook manifests](https://storybook.js.org/docs/ai/manifests)
- [Storybook agentic setup](https://storybook.js.org/docs/ai/setup)
