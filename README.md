# Claude Remote Setup

A one-page HTML guide (`index.html`) to send David so he can set up his own Claude system
remotely - no developer or terminal experience required - and end up with a working news
report generator tailored to his preferences, entirely inside the Claude desktop app.

## What it covers
1. Creating a Claude.ai account
2. Subscribing to Claude Pro
3. Downloading and signing in to the Claude desktop app
4. Creating a "News Reports" Project and setting one combined instructions block covering:
   - his standing report preferences (location, topics, tone, length, sources)
   - the professional report format every report follows
5. Turning on web search
6. Running his first report
7. Giving feedback so future reports improve (he can ask Claude to make feedback
   permanent by updating the saved Project instructions)
8. A troubleshooting FAQ for common setup snags

Deliberately does not use Claude Code, npm, or any terminal step - David is not
comfortable with the command line, so everything happens in the desktop app's normal
chat/Projects UI.

## How to use this project
Open `index.html` directly in a browser, or host it (e.g. a static file host, or attach it
to an email) and send the link/file to David. It's fully self-contained - no server,
no build step, no external dependencies. Progress checkboxes persist per-device via
localStorage so he can leave and resume the guide. The progress bar stays pinned to the
top of the screen while scrolling.

## Stack
Pure HTML / CSS / JS. No framework, no bundler, no build step.
