# Compendium

A game system's **Compendium** tab collects the rules content linked to it -
spells, conditions, monsters, classes, rules - in one place to browse and
search. It reads [content packs](/guide/characters#content-packs-and-rulesets),
so a server with the D&D 5e SRD pack installed has a working compendium as soon
as the pack is linked to a system. Nothing needs importing.

## Setting one up

A GM or an admin links content to a system from its page:

1. Open the system and choose **Edit**.
2. Under **Compendium**, tick the **content packs** that should fill it and the
   **character sheets** its players use.

Each tick is saved straight away. A system can link several packs - the SRD and
a homebrew pack, say - and one pack can serve several systems, so the same SRD
can fill both a "D&D 5e" and a "D&D 5e (2024)" shelf.

Links are kept by the pack's and sheet's id, so uninstalling a pack and
installing it again, or updating it, leaves the system linked. A linked pack
that isn't installed right now shows as **not installed** in the edit form,
where you can untick it.

Once something is linked, the system's page has two tabs: **Books** and
**Compendium**.

## Reading it

The Compendium tab lists each kind of content the linked packs hold, with how
many entries it has. Open one for a list you can **search**, **filter** by the
fields its pack marks as filters (a spell's level and school, a monster's type
and challenge rating), and **page** through.

Each entry opens on its own address, so you can bookmark it or link to it from a
campaign note. The search box above the list looks across every kind at once,
and entries also appear in the global **Search**, in a **Compendium** section
that follows its **System** filter.

Every compendium page ends with the credit each pack must be shown under, word
for word, as open licences such as CC BY 4.0 require.

## Sheets for a system

The character sheets linked to a system are listed on its page. Choosing one
opens **Characters** with a new character already on that sheet. A sheet you
don't have is named but not a link, so you know which one to install.

## Where the content comes from

- **Linked content packs**, read-only.
- **Rulesets** written for the same sheets - the server's, your campaigns' and
  your own. A table's house version of a spell shows beside the SRD's, marked
  with its ruleset. A ruleset that is an unchanged copy of a linked pack isn't
  shown twice.

How an entry reads comes from the add-ons: the pack's sheet if you have it,
otherwise the content types the pack declares itself (this is how the SRD packs
carry conditions, rules and monsters that no sheet uses), otherwise the entry's
own values.

## Who sees what

The compendium follows the system: if you can open the system you can read its
compendium, and a system hidden from you hides its compendium and keeps its
entries out of your search. A ruleset's entries reach only the people who can
read that ruleset. Guests have no library access, so no compendium either.

Only GMs and admins change what a system is linked to.

::: tip Writing a pack
A pack's `_meta.json` can declare its own `content_types`, in the same shape a
character sheet uses. See the community repository's
[content pack guide](https://github.com/grimoire-codex/community-add-ons/blob/main/content-packs/README.md).

A `textarea` field with `"format": "markdown"` is drawn as Markdown - lists,
tables, headings, **bold** and links - so a monster's attacks can be a list or a
table. As in any Markdown, a single line break is read as a space, so leave a
blank line between paragraphs. Search reads the words, not the link addresses. A
link can open a book at a page, as in `[Rules, p. 87](/library/book/<id>?page=89)`,
but book ids differ between servers, so such a pack suits one library.

```json
"attacks": { "type": "textarea", "label": "Attacks", "format": "markdown" }
```
:::
