# Contributing

Thanks for wanting to make this map better. Pick whichever way works best for you.

## Option 1: the 30-second submission form (recommended)

[Fill in the submission form](https://tally.so/r/LDb8lj?src=contributing-en). Only the link and your name are required, and no login is needed. Good for:

- Muse tutorials, hands-on reviews or videos you made yourself
- Web pages, tools or anything else you built with Muse
- Someone else's article you think is worth recommending (choose "I'm recommending someone else's work")

## Option 2: GitHub issue form

[Open a recommendation](https://github.com/iamvista/awesome-muse-map-tw/issues/new/choose). Use this for reporting broken links or corrections too.

## Option 3: send a pull request

1. Add an entry to [`data/resources.json`](../data/resources.json) (fields below)
2. From the repo root, run `npm ci && node scripts/build.mjs && node scripts/lint-zh.mjs`
3. Commit the data together with the generated files. Don't edit generated files by hand; CI checks them

| Field | Description |
|---|---|
| `id` | Lowercase letters and hyphens, unique |
| `kind` | guide, case, review (hands-on test), video, article (opinion), community, official, news |
| `title` | The original title, exactly as published |
| `url` | Link to the original |
| `author`, `source` | The author and the platform or outlet it was published on |
| `date` | Publication date, YYYY-MM-DD |
| `stations` | Station ids, see [`data/stations.json`](../data/stations.json) |
| `roles` | Ids of the roles it suits, see [`data/roles.json`](../data/roles.json) |
| `takeaway` | A one-line summary in your own words, not copied from the original |
| `featured` | Maintainer's pick; set it to false in submissions |

## What we include

- It's about Muse and shows the actual process: what was asked, what Muse did and how it turned out
- It's publicly readable, with no login or paywall
- Phone numbers, addresses, emails, order numbers and other people's faces are blurred out in screenshots
- No pure ads, affiliate posts or content farms

## Language and style

The main map is written in Traditional Chinese, following Taiwanese usage and full-width punctuation, and CI runs [`scripts/lint-zh.mjs`](../scripts/lint-zh.mjs) to check it. Original titles and proper nouns are kept as published and aren't checked. If you're submitting in English, just write in English: the maintainer will handle the Chinese wording and formatting.

## Removal or changes

If you're the author of an included resource and want it changed or removed, let us know at https://www.vista.tw/contact and we'll take care of it as soon as we can.
