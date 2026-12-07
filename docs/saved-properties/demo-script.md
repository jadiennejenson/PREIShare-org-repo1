# Saved Properties sponsor demo script

SCAFFOLD — compare your file to this shape. Do not commit this file unchanged.
Replace every [bracket] with words you read in the existing files.
Audience: a sponsor who does not write code.
Branch: feature/saved-properties
This file is the talk track only. It is not the rehearsal notes and not a pull request.

## Who this is for

[One or two sentences: we will click through the private Saved list in the app you already have. We will not tour code.]

## What not to claim

Say these limits out loud if the sponsor asks "is this a new site?"

- This is not a new website and not a new hosting project. It is the same PREIshare app.
- We did not add a second embedding column, and we did not add a new similarity function. More like this reuses the search this app already had.
- This script is not proof the change is merged, and it is not proof it is already on the public Production URL.
- We will not show passwords, keys, or .env values.
- Hiding the Save button is not what keeps the list private.

## People in the demo

- Investor A: the test account that saves a property. Do not write the password here.
- Investor B: a different test account you already have. Used only to show B cannot see A's shortlist. Do not create a new database.

## Click map

Every beat below must appear in this table. Paths must be files that already exist.

| Beat | What you click | Words on screen | File this click maps to | Why this shows the list is private |
| --- | --- | --- | --- | --- |
| Sign in as Investor A | [existing sign-in control] | [words you see] | src/routes/saved.tsx sends a visitor who is not signed in to the existing login page | The shortlist is not a public page |
| Save from a property card | [button label from SavePropertyButton.tsx] | [for example Save, then the remove label you read] | src/components/listings/ListingCard.tsx and src/components/listings/SavePropertyButton.tsx | The save belongs to this signed-in account, not a shared company list |
| Same control on search | [same button on one result] | [same labels] | src/components/search/SearchResults.tsx and src/components/listings/SavePropertyButton.tsx | Search listings are shared. Only the shortlist row is private |
| Open Saved | Nav label Saved | Path is /saved, not /saved-properties | src/components/layout/navConfig.ts and src/routes/saved.tsx | The page loads this account's rows. Do not type a user id in the address |
| More like this | [heading you read, often More like this] | [waiting or empty sentence you read] | src/components/saved/MoreLikeThis.tsx | Suggestions are similar listings, not another investor's private saves. No new embedding column |
| Remove one | [remove label you read] | [for example Saved — Remove] | src/components/listings/SavePropertyButton.tsx | This account removes its own row. The listing stays for everyone else |
| Investor B | Sign out with the control this app already has, then sign in as B and open Saved | B does not see A's property | src/routes/saved.tsx | Same app, different account. The database keeps each shortlist private |

## Talk track

Write full sentences you can say. Do not paste code. Suggested order keeps More like this on screen: sign in, save, open Saved, More like this, remove one, then Investor B. If you only saved one property, open More like this before you remove it, and say why you changed the order.

### 1. Sign in as Investor A

Say: [plain sentence].
Click: [existing login, not a new login page].
You should see: [what a signed-in investor sees].
Privacy, in sponsor words: a person who is not signed in does not get this shortlist.

### 2. Save a property from a card

Say: [plain sentence naming the property, not a secret].
Click: the button whose words you copied from SavePropertyButton.tsx, on the card in ListingCard.tsx.
You should see: the label change to the saved or remove words you read.
Privacy, in sponsor words: this save is for Investor A only.

### 3. Show the same control on search results

Say: [one sentence: search is the shared list; saving still makes a private row].
Click: the save button on one result in SearchResults.tsx.
Privacy, in sponsor words: we did not make the listing private. We added it to this investor's shortlist.

### 4. Open Saved

Say: [plain sentence].
Click: the nav label Saved. The address ends in /saved.
You should see: the page title from saved.tsx, and the property you saved. You should not see a box that asks for a user id.
Privacy, in sponsor words: this page is this account's list.

### 5. Open More like this

Say: [plain sentence: these are similar listings, using the search we already had].
Click or point: the More like this block from MoreLikeThis.tsx on a saved row.
You should see: the heading you read in that file. If it is still loading, say the waiting sentence you read. Do not invent results.
Privacy, in sponsor words: these suggestions are not another investor's saved list, and we did not add a second embedding column.

### 6. Remove one

Say: [plain sentence: we are taking it off A's list, not deleting the listing for everyone].
Click: the remove label you read.
You should see: that property leave A's shortlist.
Privacy, in sponsor words: only this account's row changes.

### 7. Second investor cannot see the first shortlist

Say: [plain sentence: same app, different signed-in person].
Click: the sign-out control this app already has. Do not invent a new logout page. Sign in as Investor B. Open Saved again.
You should see: Investor A's property is absent. B may have their own saves. Those are not A's.
Privacy, in sponsor words: this is the proof. Hiding a button would not be enough. Each shortlist belongs to the signed-in account.

## Read-aloud check

- I can say this without opening a code file.
- Every beat maps to a path in the click map.
- No password, key, or .env value is in this file.
- I did not claim a new website, a new hosting project, a second embedding column, or a finished Production deploy.