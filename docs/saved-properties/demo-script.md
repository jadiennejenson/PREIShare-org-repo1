# Saved Properties sponsor demo script

Audience: A sponsor who does not write code.
Branch: feature/saved-properties
This file is the talk track only. It is not the rehearsal notes and not a pull request.

## Who this is for

We will click through the private Saved list in the existing PREIshare app. We will not tour code or show implementation details.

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
| Sign in as Investor A | Use the existing sign-in control | The existing signed-in state appears | src/routes/saved.tsx sends a visitor who is not signed in to the existing login page | The shortlist is not a public page |
| Save from a property card | Save, then Saved — Remove | Save changes to Saved — Remove | src/components/listings/ListingCard.tsx and src/components/listings/SavePropertyButton.tsx | The save belongs to this signed-in account, not a shared company list |
| Same control on search | Save on one search result | Save changes to Saved — Remove | src/components/search/SearchResults.tsx and src/components/listings/SavePropertyButton.tsx | Search listings are shared. Only the shortlist row is private |
| Open Saved | Nav label Saved | Saved Properties | src/components/layout/navConfig.ts and src/routes/saved.tsx | The page loads this account's rows. Do not type a user id in the address |
| More like this | More Like This | Similar listings may appear as they load | src/components/saved/MoreLikeThis.tsx | Suggestions are similar listings, not another investor's private saves. No new embedding column |
| Remove one | Saved — Remove | The property leaves the Saved list | src/components/listings/SavePropertyButton.tsx | This account removes its own row. The listing stays for everyone else |
| Investor B | Sign out with the control this app already has, then sign in as B and open Saved | B does not see A's property | src/routes/saved.tsx | Same app, different account. The database keeps each shortlist private |

## Talk track

Write full sentences you can say. Do not paste code. Suggested order keeps More Like This on screen: sign in, save, open Saved, More Like This, remove one, then Investor B. If you only saved one property, open More Like This before you remove it, and say why you changed the order.

### 1. Sign in as Investor A

Say: Investor A signs in using the sign-in control that this app already provides.

Click: The existing sign-in control.

You should see: The app displays its normal signed-in state.

Privacy, in sponsor words: a person who is not signed in does not get this shortlist.

### 2. Save a property from a card

Say: Investor A is saving this property to a shortlist that belongs only to this account.

Click: Click Save on the property card in ListingCard.tsx. The button should then show Saved — Remove.

You should see: The label changes from Save to Saved — Remove.

Privacy, in sponsor words: this save is for Investor A only.

### 3. Show the same control on search results

Say: Search results are still shared listings, but saving one creates a private row for Investor A.

Click: Click Save on one search result in SearchResults.tsx.

You should see: The same control changes from Save to Saved — Remove.

Privacy, in sponsor words: we did not make the listing private. We added it to this investor's shortlist.

### 4. Open Saved

Say: Now we open the Saved page for Investor A.

Click: Click Saved in the navigation. The address should end in /saved.

You should see: The page title Saved Properties and the property that Investor A saved. There is no need to enter a user id.

Privacy, in sponsor words: this page is this account's list.

### 5. Open More like this

Say: These suggestions come from the property search the app already has. They are similar listings, not another investor's saved list.

Click or point: Point out the More Like This block on the saved row.

You should see: The More Like This heading. Similar listings appear after loading. If loading continues, say that suggestions are still loading without inventing a result.

Privacy, in sponsor words: these suggestions are not another investor's private saves, and we did not add a second embedding column.

### 6. Remove one

Say: We are taking this property off Investor A's list, not deleting the listing for every investor.

Click: Click Saved — Remove.

You should see: The property leave Investor A's shortlist.

Privacy, in sponsor words: only this account's row changes.

### 7. Second investor cannot see the first shortlist

Say: We sign out of Investor A and sign in as Investor B in the same app.

Click: Use the existing sign-out control. Sign in as Investor B, then open Saved again.

You should see: Investor A's property is absent. Investor B may have separate saves, but those are not Investor A's.

Privacy, in sponsor words: this is the proof. Hiding a button would not be enough. Each shortlist belongs to the signed-in account.

## Read-aloud check

- I can say this without opening a code file.
- Every beat maps to a path in the click map.
- No password, key, or .env value is in this file.
- I did not claim a new website, a new hosting project, a second embedding column, or a finished Production deploy.