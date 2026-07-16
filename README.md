# Claude Remote Setup

A one-page HTML guide (`index.html`) to send David so he can set up his own Claude system
remotely - no developer or terminal experience required - and end up with a working news
report generator tailored to his preferences, entirely at claude.ai in his web browser.

## What it covers
1. Creating a Claude.ai account
2. Subscribing to Claude Pro
3. Creating a "News Reports" Project and setting one combined instructions block covering:
   - his standing report preferences (location, topics, tone, length, sources)
   - the professional report format every report follows
4. Turning on web search
5. Running his first report and saving a copy of it (reports live only in the chat
   unless he copies the text out)
6. Giving feedback so future reports improve (he can ask Claude to make feedback
   permanent by updating the saved Project instructions)
7. A troubleshooting FAQ for common setup snags

Deliberately does not use Claude Code, npm, any terminal step, or even a separate app
install - David is not comfortable with the command line, so everything happens in the
normal claude.ai chat/Projects UI in his browser.

## How to use this project
Open `index.html` directly in a browser, or host it (e.g. a static file host, or attach it
to an email) and send the link/file to David. It's fully self-contained - no server,
no build step, no external dependencies. Progress checkboxes persist per-device via
localStorage so he can leave and resume the guide. The progress bar stays pinned to the
top of the screen while scrolling.

## Stack
Pure HTML / CSS / JS. No framework, no bundler, no build step.
