# Translating Sheep’s World

Polish and English are built into the card. Every other language is one JSON file in this folder,
merged into the single card file at build time. A text that is not translated yet shows in English.

## Add a language

1. Copy `TEMPLATE.json` to `<code>.json`, for example `sv.json`, `nl.json`, `de.json`, `ro.json`.
   Use the language code Home Assistant uses (`nl`, not `nl-NL`).
2. Fill in:
   - `name`: the language's own name, shown in Settings (`Svenska`)
   - `locale`: used for dates and numbers (`sv-SE`)
   - `and`: the word for "and" in lists (`och`)
   - `wind`: 8 compass directions, starting at N and going clockwise
   - optional `countries`: English country name to your name, for the F1 tab
   - optional `plural`: `"ro"` for Romanian number forms. Leave it out otherwise.
3. In `strings`, replace each English value with your translation.
   - Keys are the Polish originals. Do not change them.
   - Keep `{placeholders}` exactly as they are.
   - Leave a value empty (`""`) to fall back to English.
   - Do not add HTML. If the English text contains tags, keep exactly the same tags.
   - Straight double quotes (`"`) become typographic ones (`”`) in the card.
4. Delete `_how_to`. Then check the file:

   ```
   node scripts/i18n.mjs check nl
   ```

   The build stops if the file has an error: wrong types, an invalid `locale`, changed `{placeholders}` or added HTML.

5. Open a pull request with just your `<code>.json` file, or attach it to an issue.

Tip: an AI assistant can translate the template for you. Ask it to translate only the values,
keep keys and `{placeholders}` unchanged, and return valid JSON.

## How the card picks a language

Settings → Language: "As in Home Assistant" uses the HA profile language (`nl`, `nl-BE` → `nl`),
and falls back to English when there is no file for it. Any available language can also be chosen by hand on each device.

## Keeping a translation up to date

New versions add texts. `node scripts/i18n.mjs template` regenerates the template,
and `check` lists how many texts are missing. Missing ones show in English until translated.
