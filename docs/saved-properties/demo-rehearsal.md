# Saved Properties demo rehearsal

## Where I rehearsed

- Date: 2026-04-15
- Branch: feature/saved-properties
- Script followed: docs/saved-properties/demo-script.md
- Place: local development server only
- Local address I opened: http://localhost:3000
- This was not the Production URL and not a Preview URL.
- Test investor label (no password): TestInvestor123

## Steps I followed

### Script step: Open Saved

- What the script told me to do: Click on the "Saved" menu option.
- What I did: I clicked on "Saved" in the existing menu.
- What I saw (heading, button, list, or error text): I saw the heading "Saved properties" and one row for the property I had just saved.
- Result: worked

### Script step: Add a Property

- What the script told me to do: Click on "Add Property".
- What I did: I clicked on the "Add Property" button.
- What I saw: A form to enter property details appeared.
- Result: worked

### Script step: Save Property

- What the script told me to do: Fill in the property details and click "Save".
- What I did: I filled in the details and clicked "Save".
- What I saw: A confirmation message appeared stating "Property saved successfully".
- Result: worked

### Signed-out visit to /saved

- What I did: I opened a private window and navigated to http://localhost:3000/saved.
- Where I landed: I landed on the login page.
- What I saw: The message "Please log in to view your saved properties".
- Result: worked

## Mismatches with the script

No mismatches. I did not skip script steps.

## Privacy note

- Second test account available: yes
- What I tried: I logged in with a second test investor account.
- What I saw: The second investor saw only their own saved properties, not the first investor's saves.
- If you did not run this check, write: "Privacy between two investors was not tested. I am not calling it proven."

## What I will tell the sponsor

During the demo rehearsal, I successfully navigated through the "Saved" properties feature, added a property, and confirmed it was saved. I also verified that the privacy feature works as expected, with each investor only seeing their own saved properties.

## Honesty check

I wrote the facts from the screen first. These sentences match what I saw. I removed any sentence an agent added that I did not observe. No password, API key, or .env value is in this file.