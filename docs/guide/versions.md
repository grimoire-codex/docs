# Versions

Publishers often ship one book as several files: the screen edition, a two-page spreads cut, a printer-friendly version, an EPUB, a v1.0.1 with errata. Maps come gridded and gridless, as a still and an animated loop, or as a Universal VTT export. Left alone, each file is its own entry, so the library shows the same book several times and a search returns the same hit once per copy.

**Versions** fix that. Link the copies and they become one library entry. The other copies stay on disk and you can still open and download them, but they stop showing up separately.

This works for books, maps, tokens, audio and 3D models. Linking and managing versions is admin only.

## What linking changes

- **One entry.** Only the main version appears when you browse a system, a tag, favourites or search results, and only the main version counts toward a system's totals.
- **One search hit.** The other versions are left out of search results, so a search returns the book once rather than once per copy.
- **A badge.** An entry with other versions shows how many it has (*3 versions*).
- **Every file is kept.** Linking never moves, renames or deletes a file. Bulk downloads and the [OPDS](/guide/opds) catalogue still include every version, so an archive or a feed is complete.

## Linking copies

There are two ways to link copies, and both open the same comparison dialog.

**From a list.** In any list that has **Select** (a system's books, maps, tokens, audio or 3D models, your favourites, a tag's page, or search results), tick the copies and choose **Merge…** in the bar at the bottom. Then choose **Link as versions** instead of **Merge**.

**From duplicate detection.** Duplicate detection finds the copies for you. See [Finding copies](#finding-copies) below.

In the dialog:

1. Pick the copy that should represent the group with its radio button. **Main version is** names it.
2. Under each other copy, choose what it *is* from the dropdown, and add a label such as `v1.0.1` or `night lighting` if you want one.
3. Choose **Link as versions** (or press `L`).

The dropdown only offers kinds that make sense for what you are linking. Every collection offers **Version** and **Other**, plus:

| Linking | Also offers |
|---|---|
| Books | Printer friendly, Form fillable, Two-page spreads, Single pages, Black and white |
| Maps | Gridded, Gridless, Universal VTT, Video, Image, Printer friendly, Black and white |
| Tokens | Color variation, Video, Image, Black and white |
| Audio | Remix, Slowed, Sped up |
| 3D models | Presupported, Unsupported, Split, Merged |

**Video** and **Image** are the animated and still cuts of the same map or token, a pair in the same way **Gridded** and **Gridless** are. **Universal VTT** is a `.uvtt`/`.dd2vtt` export with walls and lights. **Presupported** and **Unsupported** are a resin miniature with and without its supports, and **Split** and **Merged** are a mini cut into printable parts and the same mini in one piece.

The kind is pre-filled from the filenames when Grimoire can tell (`nogrid`, `printer friendly`, `v2` and the like). If your publishers use their own markers, such as `-spreads` or `_print`, add them as [variant filename rules](/guide/filename-rules#variant-filename-rules) and the guess uses them first. The guess is only a starting point: nothing is linked until you confirm it.

## Using versions

**Switching.** Books have **Switch version** in the **⋮** menu, both in the library and in the [reader](/guide/reader). Switching in the reader keeps your page, so going from the spreads cut to the single-page cut lands you in the same place. Maps, tokens, audio and 3D models have a version dropdown on their detail page.

**How a version is named.** Each version reads as its kind and its label together, for example *Two-page spreads · v1.2*. A version marked **Version** or **Other** shows just its label, or its filename when it has no label. The filename always sits underneath in smaller text, so you can tell which file you are opening even when the end of a long filename is cut off in the library.

**Downloading.** When there is more than one version, a single download asks which one you want: the download action on a card or detail page, or **Download** in a book's **⋮** menu. With only one version, it stays a one-click download.

## Managing a book's versions

A book's **View details** panel, and its editor, list every version with a download link for each. Admins can also:

- **Rename version** - change its kind and label.
- **Make main** - make this copy the one that represents the group. The whole group moves under it in one step.
- **Unlink** - turn it back into its own library entry.
- **Delete version** - choose **Delete file** to remove it from disk too, or **Remove entry only** to drop it from Grimoire and leave the file where it is.

### Changing the main version from the dialog

You can also change the main version by linking again. Say you linked the printer-friendly cut under the form-fillable one, and then add a copy you consider the real original. Link it and pick it as the main version: the whole group moves across, so the form-fillable copy becomes a version of it and the printer-friendly cut moves with it rather than being left behind.

Versions are only ever one level deep, so a copy that is already a version of one book can't also be filed under another. When that happens the dialog names the group the copy belongs to and offers two ways forward: **Move that group here** moves that whole group under the copy you are keeping, and **Compare with the main version first** opens that group's main version beside yours so you can check the two files the move concerns before you commit.

## Finding copies

**Settings → Library → Library tools → Open duplicate detection** scans the library for copies and lists them in groups. The scan runs only when you start it, never during a normal rescan, because hashing a large library takes a while.

- **Search accuracy** sets how hard it looks. **Exact** compares file contents only: it is fast and never wrong, but misses a book scanned twice. **High** (the default) also catches renamed copies and similar text. **Medium** and **Low** cast a wider net and need more checking.
- **Collections** limits the scan to the collections you tick. Leave them all unticked to scan everything.

Each group shows why it matched (identical files, similar title, similar contents, or a gridded/gridless pair). **Review** opens the copies side by side at full size, and for books the **‹ ›** buttons turn every copy's page at once. Then choose one of:

| Action | Key | Use it when |
|---|---|---|
| **Merge** | `M` | The copies are the same file twice. Everything attached to the others (tags, bookmarks, favourites, campaign links, share links and more) moves to the copy you keep. The other files stay on disk unless you tick **Also delete the other files from disk**. |
| **Link as versions** | `L` | The copies are genuinely different cuts of one book. Every copy is kept as described above. |
| **Not duplicates** | `D` | They only look alike. Grimoire remembers the decision, and **Show dismissed** lets you restore it later. |

Each decision moves on to the next group. Press `S` or `→` to skip, `←` to go back, `1`-`4` to pick the copy to keep, and `?` to show the shortcuts.

::: tip Nothing is deleted without you
Duplicate detection only ever suggests. No setting makes it delete, merge or link anything on its own.
:::
