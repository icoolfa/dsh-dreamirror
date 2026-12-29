---
name: dreamirror-media
description: Use when the user wants Dreamirror to generate AI images or videos, poll or cancel a Dreamirror task, list authorized models, or check a Dreamirror balance.
---

# Dreamirror media

Dreamirror exposes six MCP tools for AI media generation. Tool names can be namespaced by the client, for example `dreamirror_generate_image` or `mcp__dreamirror__dreamirror_generate_image`.

## Workflow

1. **Check the available models first.** Call `dreamirror_list_models` and use only exact model names returned for the current connection. For a Dreamirror site API key, all enabled models are returned automatically. If the list is empty and the user has a legacy model-specific key, tell them to authorize at least one image or video model at `https://dreamirror.tv/#/api-key`; new users should create a site API key instead. Do not paste API keys into chat; keys belong in the client's Dreamirror connection settings.
2. **Generate an image** with `dreamirror_generate_image`:
   - Required: `model`, plus `prompt` and/or `image_url`.
   - Optional: `negative_prompt`, `mask`, `reference_images`, `ratio`, `resolution`, `size`, `extra`.
   - Use the exact returned model name. Image-to-image and reference images depend on the model.
3. **Generate a video** with `dreamirror_generate_video`:
   - Required: `model`, `prompt`.
   - Optional: `image_url`, `reference_images`, `video_url`, `audio_url`, `audio_urls`, `generate_audio`, `audio_params`, `duration`, `resolution`, `extra`.
4. **Poll every generation task** with `dreamirror_get_task` until `status` is `completed` or `failed`. The generate tools normally return a `task_id` and `status: "processing"`; if they already return `completed`, use the returned result URL directly.
5. **Cancel** with `dreamirror_cancel_task` only when the user explicitly asks to stop a task.
6. **Balance** is available through `dreamirror_get_balance`. Current Dreamirror API keys must have a positive balance, so the balance tool can itself return 402 at zero balance.

## Task results

- Completed tasks include a result URL. Share the URL with the user; do not download or upload it unless the user asks.
- Image/video generation consumes Dreamirror credits. Before a large or expensive run, state the model and important settings, and keep within the user's budget.
- Do not submit a task with a model that `dreamirror_list_models` did not return.

## Current limitations and errors

- Local image files: send an HTTPS URL or a data URL/base64 image where supported by the client/tool. Local video and audio files currently require public URLs; there is no Dreamirror upload tool yet.
- `401`: missing, invalid, disabled, or expired API key; also returned before MCP processing when no key is provided.
- `402`: insufficient balance. The existing key middleware checks this before every request, including read-only tools.
- `403`: the model is not authorized for this API key. Ask the user to authorize it on the Dreamirror API Key page.
- The key's model authorization and monthly quota apply to every call.

## Response style

- Use the user's language.
- Keep task IDs and authentication details out of public documentation unless the user explicitly wants debugging details.
- Do not expose the API key in messages, logs, or generated files.
