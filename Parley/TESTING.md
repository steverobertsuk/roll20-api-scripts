# Parley: testing

## Automated tests

```bash
npm run build -- --no-bump
npm test
```

## Checks in a live game

Use a game with nobody else online: recordings are heard by everyone.

1. Type `!parley`: the menu opens. Open the Help handout from Help.
2. Click Import, paste a text into the handout, save, and type `!parley import`. The numbers match the text. Import it.
3. Move the players' ribbon to a page named in the text and click Here: that place opens.
4. Preview a line, then send it. The card has the speaker's picture, and the recording plays once.
5. Send a line, then click Next on two more: each waits for the one before.
6. Send a line and click Stop talking: the voice stops and nothing follows.
7. Play music, then send a line: the music carries on.
8. As a player, open the Dialogue handout: it holds only the lines sent.
9. Make a voice journal, use its buttons, then delete it.
10. Restart the sandbox: the lines and sent marks are still there.
