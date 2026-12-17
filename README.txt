ZmSurvive - APK build (GitHub Actions)

1) Create a free GitHub account, then a new repository (e.g. zmsurvive).
2) Upload everything from this folder to the repository:
   package.json, capacitor.config.json, .gitignore, www/, assets/ and .github/
   (If the .github folder does not upload, use "Add file > Create new file",
   type the name  .github/workflows/build.yml  and paste the contents of that file.)
3) Open the "Actions" tab. The build starts by itself (about 5-8 minutes).
4) When it is green, open the run and download "ZmSurvive-apk" from Artifacts (a zip).
   Unzip it to get app-debug.apk.
5) In BlueStacks: drag app-debug.apk onto the window (or "Install apk"), then open ZmSurvive.

Multiplayer: the phone with its hotspot ON taps MULTIPLAYER > HOST GAME; the other phone joins that Wi-Fi, then MULTIPLAYER > JOIN GAME > CONNECT.
Icon: replace assets/icon-only.png with your hat image (1024x1024 PNG) and commit.
To update the game: replace www/index.html and commit.


=== v1.0 additions ===
- Settings > BUTTON LAYOUT: drag every on-screen button anywhere, resize, reset.
- Settings > ABOUT ME: Telegram @MazyGe (opens the Telegram app).
- Shop: guns / upgrades / PREMIUM (ENTER THE CODE + BUY). Codes are stored only as hashes in the game.
- 4 giants (checkpoints 50/100/150/199) with weak points: red marker = player 1, blue = player 2.
- Rooftops, pits (+100 coins when cleared), ladders, story dialogue with English subtitles, safe city ending.
- App icon = assets/icon-only.png (your hat image). The GitHub workflow generates all icon sizes from it.
Build: python3 tools/build.py  (joins src/*.js into www/index.html)

=== v1.1 ===
- Realistic human characters (proportions, run/jump/shoot/hurt/die/sit animations).
- Giants/bosses every 25 checkpoints; shorter checkpoints (~2-3 hours total); much harder late game.
- Campfire at the end of every checkpoint: rest, heal, open SHOP/UPGRADE, then CONTINUE.
- 10 save slots (main menu > SAVE SLOTS).

v1.2
- Karambit: now a pure trick - toggle it with the button / key F, it spins in the character's hand (no damage, no timer).
- Pause menu: ESC key, the top-left button or the Android back button. Resume / Loadout / Shop / Settings / Main menu / Quit.
- Loadout screen: TAB key or the new LOADOUT button. Pick any owned gun for slot 1 and slot 2 (Q / R still swap in battle).
- Multiplayer detection fixed for the APK (uses Capacitor.Plugins.LanLink).
- True full screen: the picture now fills the whole phone (wide screens see more of the world), immersive mode + notch support.
