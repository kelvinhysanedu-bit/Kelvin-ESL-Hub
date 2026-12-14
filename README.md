# Tr. Kelvin's ESL Hub

A live weekly-quiz dashboard for B1 to C1 adult learners. Students create a profile (username and PIN, no email), take the quiz, review their mistakes, and see a live leaderboard with skill tags such as "Grammar Architect" and "Diplomat". There is also an idiom of the day and a quote of the week that students can comment on. Hosted free on GitHub Pages, with live data in Firebase.

## Idiom of the day and quote of the week

- **Idiom of the day** changes by itself at midnight (the student's local time). 43 idioms are ready, so it runs for 43 days and then starts again.
- **Quote of the week** changes every Monday. 14 quotes are ready (14 weeks), then it starts again.
- Both sit in the right-hand column, below the next quiz. Each one has a simple meaning and an example sentence. Tapping the card opens a pop-up with a question to spark ideas and a space for students to share. Comments are tied to that day or week, so each new idiom starts a fresh conversation.
- Students can **edit or delete their own comments**, and tap a heart to **love** other students' comments (hover a heart to see who loved it). Editing and deleting work from the device used to post the comment, which keeps other students from changing it. Comments posted before this feature existed can only be removed by the teacher.
- You can remove any comment on the teacher page, under **Idioms & quotes**. That tab also shows the next 31 idioms and the next 8 quotes.
- **Monthly recap** (teacher page, "Monthly recap" tab): at the start of a month, pick last month. The hub works out the winners from the results and comments: quiz marathon, top of the board, never gives up (most retakes), sharp shooter, voice of the class and class favourite. No one wins more than two. Untick any you do not want, pick one comment as **Tr. Kelvin's choice**, and press **Publish to students**. Students see a small preview card below the quote of the week. Tapping it opens everyone in a pop-up. Only last month's awards are shown: until you publish them, the card says "coming soon". In December the welcome banner turns festive (lights, snow, a tree and a countdown) and shows from the 1st.
- **Word rescue**: a small card on the dashboard opens a hangman-style word game. Six balloons hold up the speech bubble and each wrong letter pops one. A new word comes up every time, and none repeats until all 50 have been played. The words, hints and example sentences are in `js/words.js`. Scores stay on the student's own device and do not affect the leaderboard.
- **Fun fact of the day**: a small card below Word rescue opens a slide deck in a pop-up. Each fact is a page in the `funfacts` folder with one entry in `js/funfacts.js`; the newest entry whose date has arrived is shown.
- To preview another day, add `?date=2026-11-20` to the student page address.
- To add your own, add a line to `IDIOMS` or `QUOTES` in `js/content.js` (the format is the same as the lines already there). Quotes marked "attributed" are widely credited to that person but not firmly documented.

## Try it now (demo mode)

With no Firebase config the hub runs in demo mode. Data stays in your browser. Class code: `demo`.

Double-click **start.bat**. It starts a small local server and opens the teacher page. Keep its window open while you use the hub.

- Students: http://localhost:8080/
- Teacher: http://localhost:8080/admin.html

Don't double-click `index.html` or `admin.html` directly. Browsers block the page's scripts when opened as plain files.

## Leaderboard on the teacher page

The **Leaderboard** tab on the teacher page shows the same live ranking students see, with a tab for each week, All time, and a level filter, without you having to join as a student. It updates by itself as scores come in. **Present full screen** opens a large version for projecting in class. Press Esc to exit. It stays live while you present, and you can still switch weeks.

## Weekly announcement poster

The teacher page has a **Poster** tab that builds a poster for a new quiz. It fills itself from the quiz you choose (title, number of questions, areas covered), the idiom of the day and quote of the week for the date you pick, a **leaderboard sneak peek** (the top 3 or 5 of the latest week with results, a chosen week, or all time), and your student link in a small QR code. A yellow **sticky note** holds a question for your students (for example "Have you created your profile in our ESL Hub?") and is fully editable. Each section can be switched off. Choose a size (portrait, square, story or A4 print) and press **Download PNG**. If the text is too long for the size, a warning appears. A top 5 leaderboard needs the story or A4 size. The leaderboard shows students' names and scores, so turn it off for public posts if you prefer. The "class code in the QR code" box controls whether the code is built into the link. Leave it ticked for posting in your class group, and untick it for public posts, since anyone who scans a code with the class code in it can join.

## What students can do

- **Join with just a name and a PIN.** The teacher shares a link with the class code built in (`.../?class=yourcode`, with a QR code on the teacher page), so students never type the code. Their name is also what the leaderboard shows. Two students can use the same name: the PIN tells them apart, and if both pick the same PIN the second is asked to choose another. On a device they have used before, the sign-in screen lists their name so they only type the PIN. The PIN field has a Show/Hide button.
- **Take the weekly quiz** at any time, as many times as they like. Each attempt is saved and counted.
- **Choose which attempt counts.** The leaderboard shows a student's first try. If they have taken a quiz two or more times, **Profile > My quizzes** lets them choose a different attempt with **Use this score**. They can change it back at any time. Nothing about this appears on the dashboard or the result screen. Students who never choose stay on their first try.
- **See the leaderboard** live: rank, name, level, a title for their strongest area, a bar for each of the eight areas, and total points. There is a tab for each week (newest first) plus **All time**, and a level filter. When a new quiz is opened, it becomes the top quiz card and the leaderboard switches to its tab automatically. Older quizzes that are still open are gathered behind one "Earlier quizzes" bar in the same card. It drops down to show them grouped by month, with a count of how many you have not taken yet. Set one to **Closed** to remove its row; its tab and scores stay.
- **Edit their profile** at any time: their name, level (B1, B2, C1), colour and picture. A new name shows straight away on the leaderboard and in comments, and they can sign in with either the new name or the name they joined with. If two students end up with the same name and the same PIN, the sign-in asks them to see the teacher, who can use **Set PIN**.
- **Review every quiz they've taken**: the right answer, their answer, and the "Why" you wrote, with the reading text or listening transcript. Open and closed quizzes can be reviewed.

## Quiz areas

Based on what Cambridge B2 First and C1 Advanced test (Reading and Use of English parts 1 to 4, reading, listening, and speaking and writing tasks).

| Area | Word to use | Tests |
|---|---|---|
| Grammar | `grammar` | tenses, conditionals, modals, passives, reported speech |
| Vocabulary & collocations | `vocabulary` | collocations, fixed phrases, shades of meaning |
| Phrasal verbs & idioms | `phrasal` | multi-word verbs and idioms in context |
| Word formation | `wordform` | prefixes, suffixes, word families |
| Functional language & register | `functional` | polite requests, disagreeing, suggesting, formal vs informal |
| Reading | `reading` | detail, opinion, tone, inference |
| Rewriting & error correction | `writing` | key-word transformations, word order, fixing errors |
| Listening | `listening` | short talks: gist, detail, attitude |

Free writing and speaking can't be marked automatically. Give feedback on those separately.

## Writing a quiz

On the teacher page, **Quizzes > Load example** shows a full quiz. You can paste text, upload a .txt file, or use JSON. The guide on that page lists every option. In short:

```
Title: Week 2: Travel and Culture
Date: 2026-10-16

[grammar]
Q: If I ___ the job offer last year, I would be living in Berlin now.
a) accepted
*b) had accepted
c) would accept
Why: A mixed conditional uses had + past participle, then would + infinitive.

[wordform]
Q: She showed great ___ in finding a solution. (CREATE)
Answer: creativity
```

- Put `*` before the correct option.
- For typed answers, list every acceptable answer after `Answer:` separated by `|`. Capitals, extra spaces, commas and a final full stop are ignored.
- `Passage:` (reading) and `Script:` (listening) are shared by the questions that follow.
- Listening: the student's device reads the Script aloud (3 plays, voice quality depends on the device). Use `Audio: https://...mp3` instead for a real recording.
- Quiz status: **Draft** is hidden, **Open** can be taken, **Closed** can only be reviewed by students who took it.

## Go live

### 1. Firebase (stores profiles, quizzes, scores)

1. Go to https://console.firebase.google.com and **Add project** (Analytics not needed).
2. **Build > Firestore Database > Create database**. Choose production mode and the region nearest your students.
3. **Build > Authentication > Get started > Sign-in method**. Enable **Anonymous** and **Google**.
4. **Authentication > Settings > Authorized domains**. Add `YOUR-GITHUB-USERNAME.github.io`.
5. **Project settings (gear) > Your apps > Web (`</>`)**. Register an app and copy the `firebaseConfig` values into `js/config.js`. These values are not secret; the rules protect the data.
6. **Firestore > Rules**. Paste in `firestore.rules`, replace `REPLACE_WITH_TEACHER_EMAIL` with your Google account email, and **Publish**. Do this every time you update the app, because the rules change with new features.

### 2. GitHub Pages (hosts the website)

1. Create a **public** repository (free Pages needs public).
2. Push this folder to it:
   ```
   git init
   git add .
   git commit -m "ESL Hub"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
3. Repo **Settings > Pages > Deploy from a branch > main / (root)**.
4. Your hub is at `https://YOUR-USERNAME.github.io/YOUR-REPO/`. The teacher page is `/admin.html`.

### 3. First time as teacher

1. Open `/admin.html` and sign in with Google.
2. **Class** tab: set a class code, then share the **Student link** (or show the QR code) with your students.
3. **Quizzes** tab: paste a quiz, choose **Open**, and save.
4. **Announcements** tab: set the next quiz date and the extra sections.

On the teacher page, **Class > Results** lists every attempt, with **On board** marking the one that counts on the leaderboard. The CSV has the same columns. To try the hub with practice data without touching the live data, add `?demo=1` to the address.

If a student forgets their PIN, use **Class > Students > Set PIN** and type a new one for them. Their results and profile stay as they are. PINs are stored scrambled, so the current PIN can't be shown. **Remove** deletes a student's sign-in only; their results stay.

## How tags work

- Everyone gets a title from their strongest area (at least 70% and at least 2 points), such as Grammar Architect. Below that, "On the rise".
- A "Best at ..." crown goes to the top scorer in an area (75% or more). Ties share it. Each player shows at most one.
- After a quiz, students see which area to practise next.

## Limits to know about

This is classroom-grade, not exam-grade security.

- Quiz answers are stored in the quiz so the page can mark it, and closed quizzes stay readable for review. A student who opens the browser developer tools could find the answers of an open quiz.
- The PIN is checked in the browser. A student who knows a classmate's name could try PINs.
- Anyone signed in can edit any profile name and picture through the browser developer tools.
- Teacher rights depend on the one email in `firestore.rules`.
