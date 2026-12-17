# Campaigns

Grimoire has a built-in campaign tracker with two modes.

## Campaign types

### GM Campaigns
Created by GMs or admins. Supports player invitations, a banner image, character art and character sheets per member, resource linking with per-resource visibility, a markdown wiki for notes, and scheduling.

Every GM campaign also has a [GM screen](/guide/gm-screen) - a board of tools only the GM sees, for Fear or Malice, countdowns, token pools, the turn order and the party's hit points at a glance. Open it from **GM screen** beside **Open Notes** on the campaign page.

### Personal Campaigns
Private to a single user. No sharing. A player can keep one to track their own notes for a game someone else runs, and put their [character](./characters#characters-and-campaigns) in it.

## Creating a campaign

Campaign creation uses a short wizard: pick a system, then choose resources. The system's core books are suggested by default and anything can be added (with a search) or removed, each set to **Shared with players**, **GM only**, or **Private**. The campaign **description** supports markdown, and you can name a **custom game system** that isn't in your library (handy for keeping notes on a system you don't own).

## Invitations

When a GM invites you to a campaign, an **invite banner** appears at the top of the app so you can **accept** (join the campaign) or **decline** it from anywhere. Only you can answer your invitation. Declining removes it, so the GM would have to invite you again if you change your mind. You can dismiss the banner for the current browser session; it reappears the next time you open the app while an invite is still pending.

## Characters, art, and sheets

Campaign members can set a **character name** per campaign (editable by both the GM and the player), upload **character art** (shown as their avatar), and a **character sheet** (PDF or image).

A player can also **create a sheet from a template** (duplicating a form-fillable PDF from the library's **Character Sheets** category, filtered to the campaign's system, or a campaign file) and **fill it in directly in the app**: the real PDF is rendered in the browser and the player types into the form fields on the page itself, then saves a filled copy. The same in-app editing works for any form-fillable PDF a player uploads, so sheets can be updated as characters advance.

Sheets can be downloaded at any time, and re-uploading prompts a warning (with an option to download the current version first) before the previous one is replaced.

Users can also set a **display name** in **Settings → Account** that appears in place of their username across the app - up to 100 characters on one line, and not another account's username or display name (guests aside).

For a live sheet that calculates its own values, use the [character builder](./characters) instead: put a character in the campaign and everyone at the table can read it. The campaign's **Characters** card lists them under each player - the GM's own NPCs included - and **Add character** brings one of yours to the table. A player may keep several characters in one campaign, marking a fallen one **Dead** or **Retired** rather than deleting it; those fold away under the player's **past characters** so the card leads with who is being played now. See [Characters on the campaign page](./characters#on-the-campaign-page).

## Per-user campaign access

Each user has a **campaign access** toggle (admins manage it per user in **Settings → People**; enabled by default). Disabling it does **not** delete any existing campaigns. It only:

- Prevents the user from creating campaigns, being added to new ones, and editing/linking resources.
- Keeps their read access to campaigns they already own or belong to; in member lists they are flagged as **Access disabled**.
- Locks any campaign they **own** to read-only for everyone (players keep view access, lose all edits) until the owner's access is restored. No new wiki pages can be added to it, in the app or by an [AI assistant](/guide/mcp).

When OIDC is configured, this flag can be driven by the provider's [permissions claim](/guide/oidc) (`campaignAccess`). A missing key leaves the account's current setting unchanged, and new accounts start with access enabled.

## Guest invites

Guests let you share a single campaign with people who don't have full accounts, a code-only account scoped to one campaign, with no access to the rest of the library. See the [Guest Access](/guide/guest-access) guide.

## Notes wiki

Each campaign has a full-page markdown **wiki** (opened from the campaign overview) for building out the world: session recaps, lore, NPCs, and plans:

- **Markdown** with tables, images, and the usual formatting, edited side-by-side with a live preview.
- **Diagrams**: a ` ```mermaid ` code block is drawn as a diagram, on the page and in the editor preview: an adventure's flowchart, a timeline, a faction map, a family tree. The block holds [Mermaid syntax](https://mermaid.js.org/intro/syntax-reference.html). Diagrams follow the light/dark theme; one that doesn't parse shows its source, with the error behind **Show error**. Obsidian draws the same blocks, so diagrams survive a Markdown export and re-import. A line such as `||Steward --> Traitor||` inside a diagram is a GM secret, drawn for the GM only. Because double pipes in a code block always pair up as a secret, write an ER diagram's "exactly one" as `only one` or `1` rather than `||`.
- **Visibility per page**: *GM only*, *Public* (all members), or *Private* (specific members). Change it from the visibility badge on the page: the badge is a dropdown, and for *Private* pages it lists members so you can grant or revoke access without opening the editor.
- **GM secrets inline**: wrap text in `||double pipes||` (or use the **GM secret** button) to hide just that span inside an otherwise shared page. The GM sees it highlighted; players receive nothing at all — the secret is stripped before the page reaches them, leaving no text and no placeholder, so a player never even knows a secret is there. (Personal campaigns keep everything, since only you can read them.) Your secrets survive a player editing their own page: when they save, the server re-weaves each secret back into the exact spot it was — even if the player edited the text above and below it. If a player rewrites so much that the spot can't be found, the secret isn't lost; it's moved to the bottom of the page for you to reposition.
- **Autosave and drafts**: a note only you can see is saved a couple of seconds after you stop typing, and the editor says so beside **Save**. A note other people can read waits for you to press **Save**, because saving it is what shows it to them; until then your changes are kept as a draft in your browser. A new note is autosaved for you alone, whatever visibility you pick, until you press **Save**.
  - **Ctrl+S** (**Cmd+S** on a Mac) saves without closing the editor, and creates pages for any new `[[links]]`. Autosave doesn't, as the title may be half typed.
  - **Cancel** undoes everything since you opened the editor or last saved it yourself, autosaves included, after asking.
  - If a tab closes or the connection drops first, the note shows that it has unsaved changes the next time you open it in that browser, and offers them back. Signing out clears the drafts.
  - If the note was changed on another device meanwhile, autosave stops and says so instead of overwriting it.
- **Deleting is the author's**: you can only delete a note you wrote, so a player can't delete the GM's notes and the GM can't delete a player's, no matter who can edit it. The GM has two exceptions: a note that is still an empty stub (such as one someone else's `[[link]]` created, with no text, icon, date, parent or subpages), and a note whose author is no longer around (a removed guest or a deleted account), which the GM can also make private or share. **Delete selected** only ever deletes notes you wrote and hides the rest from your view; the GM deletes a stub from its own page. Someone removed from the campaign can no longer delete the notes they wrote there. Deleted notes go to the [trash](#history-and-trash).
- **Nested pages**: organize the sidebar as a tree: any page can hold subpages to any depth. Drag pages to re-nest them, add a subpage from the parent row, and collapse/expand branches. Deleting a page lifts its subpages up to the parent rather than removing them, and moves the page itself to the [trash](#history-and-trash).
- **Page links**: write `[[Page Title]]` to link pages; missing targets are auto-created as stubs (up to 50 per save - the rest are created on the next save), and each page shows what links back to it. A link the GM writes inside a `||secret||` creates a GM-only page and shows as a backlink to the GM alone; that page stays GM-only if the link later moves out of the secret, until you change who sees it. A `[[...]]` inside a code block is code, not a link. Because a title is written into the links that point at it, a page title can't contain `|`, `[`, `]` or a line break. A title that arrives another way - an imported page, or one a link or map pin creates - has each run of those characters replaced with a space.
- **Grimoire embeds**: drop a book (optionally at a page), map, token, audio track (plays in the global player; a note with several can be played as a playlist via **Play all**), or campaign file straight into a page. The embed picker lists the campaign's linked resources. You can also **upload an image** right from the picker, and it's embedded inline and added to your linked resources. Click an embedded image to see it full screen: click it again for its own size, pinch to zoom on a phone, and press Escape or click outside it to close.

### Map pages

A map page is built around a map, so a region map becomes a way into the wiki: click the pin on Waterdeep and you land on the *Waterdeep* page. Start one with the map button beside **New page**, then pick its map: an image map linked to the campaign, or one of the campaign's uploaded images. The GM can also search the library (the map is linked to the campaign for you) or upload an image on the spot. The map pans and zooms, and the page's own text sits underneath as a description.

- **Pins**: anyone who can edit the page can pin places on it. Press **Edit pins**, click the map to drop a pin, drag one to move it, or click it to set its label, icon, and the page it opens. Naming a page that doesn't exist yet creates it, as a `[[link]]` does. From the keyboard, **Add pin** puts one in the middle of the map and the arrow keys move a focused pin (Shift for bigger steps). **Locations** under the map lists every pin with a link to its page.
- **Pins are links**: a pin follows its page when the page is renamed or moved, and the page lists the map as *Pinned on Sword Coast*. Delete a public page and the pin stays on the map, marked as not linked. Delete a page that not everyone could see and its pin is never shown to anyone new: the GM's own becomes a GM-only pin, and any other goes with the page.
- **Who sees a pin**: only someone who can see both the map page and the page the pin opens, so a public map never gives away where a GM-only page is. The GM can also make a pin **GM only**, for a place the players haven't found yet.
- **When the map leaves the library**: moving or renaming the map, in Grimoire or on disk, keeps its map pages working. Deleting it through Grimoire first copies it into each campaign that uses it, within the campaign's upload limits, and the delete dialog lists who keeps a copy. A map that can't be kept, or was deleted outside Grimoire, leaves the page showing a placeholder with **Replace map**; the pins stay where they were.

Only image maps (PNG, JPEG, WebP, GIF, BMP) can be a map page's picture for now. Map pages and their pins come through wiki export and import.

::: info Migration from session notes
Existing session notes are automatically rolled into wiki pages (nested under a "Session Notes" page) the first time the new version starts; empty notes are discarded.
:::

### History and trash

Every page keeps its earlier versions. Choose **History** (the clock button beside a page's title) to see who changed it and when, read any version, and compare it with the page as it is now. Lines marked − are in that version but no longer on the page; lines marked + were added since. **Restore this version** puts its title and text back. The restore is saved as a version of its own, so it can be undone the same way.

- **Saving as you type doesn't flood the list**: saves by one person within ten minutes count as one version. A page keeps its 200 newest versions.
- **History follows the page's visibility**: anyone who can read a page can read its history, and GM secrets stay hidden from players in old versions too. Drafts you wrote while a page was *GM only* or *Self only* stay yours after you share it. Restoring needs edit rights.
- **Pages written before history existed** get their old text as the first version the next time they are saved.

Deleting a page moves it to the **Trash** (at the bottom of the page list) for 30 days. Its author, or the GM for a stub or a page whose author has left, can **Restore** it or **Delete forever**, and whoever deleted it can also restore it. A restored page comes back with its text, history, icon, sharing and map pins, under its old parent if that page is still there, and links to it work again. Anyone else who could read the page sees it in the trash but can't change it. After 30 days a page is deleted for good.

### Import & export

GM-only. Export the whole wiki as a Markdown `.zip` (one file per page with YAML frontmatter, an Obsidian-style vault) or a JSON bundle. Import pages from Markdown, a Grimoire JSON bundle, or a **LegendKeeper** export (`.json`, `.lk`, or `.zip`). **Choose folder** picks a directory of Markdown straight off disk (an Obsidian vault, say) and uploads the whole set at once, with no zipping first; only Markdown is read, and a vault's `.obsidian/` is skipped. Either way the folder structure becomes page nesting: `Places/Cities/Waterdeep.md` imports as a Waterdeep page under Cities under Places. A folder note (`Places/Places.md`) or an `index.md` becomes that folder's page rather than a duplicate, and a page's own `parent:` frontmatter outranks its folder. LegendKeeper HTML and ProseMirror page bodies are converted to Markdown and the page hierarchy is preserved; LegendKeeper-only block types (e.g. secrets, embeds) are dropped. Imports are non-destructive: pages are always added, never overwritten.

## Resources

Link books, maps, tokens, audio, and models, or upload campaign files (handouts, images, etc.) the GM keeps with the campaign.

**Link Resource** opens a picker that browses your library by folder, one type at a time. Tick items one by one, or tick a **folder** to take everything in it, subfolders included - the whole *Curse of Strahd* folder of maps in one click. Ticking it again clears it, and a folder that is only partly selected shows a dash. While you search, a folder's tick takes just the matching items. **Add all with tag…** adds everything carrying a tag. Sections hidden in **Settings → Sidebar** (maps, tokens, audio or models) don't appear in the picker.

Each resource has a visibility:

| Visibility | Who can see it |
|---|---|
| **Public** | All players |
| **Private** | Specific players (e.g. a handout for 2 of 4) |
| **GM only** | Just the GM |

Resources group under their type by default, but the GM can create custom categories (e.g. *Player Handouts*), drag items between categories and reorder them, and delete categories (keeping items uncategorized or unlinking them). Each group can be **collapsed or expanded** (remembered per campaign), and the GM can **reorder all the groups** (custom categories and the built-in Books / Maps / Tokens / Audio / Files groups together) from the category manager.

Uploaded campaign files live in the data directory, separate from the library. Admins can disable these uploads app-wide or cap them by per-file and per-campaign size in **Settings → Access & sharing → Campaign Uploads** (admins themselves are exempt).

## Session scheduling

GM campaigns support recurring session schedules:

| Pattern | Description |
|---|---|
| **Weekly** | Same day(s) every week |
| **Biweekly** | Every other week, anchored to a reference date |
| **Monthly** | Nth weekday of the month (e.g. "first Friday") |
| **Rotating** | A cycle of two to four weeks, each with its own day(s) or none - Friday one week and Saturday the next, say. A date in the cycle's first week anchors it |
| **Custom** | Explicit list of dates |

Session note stubs are auto-created the day before each scheduled session. Players can mark their availability for upcoming dates, and the GM can cancel individual dates.
