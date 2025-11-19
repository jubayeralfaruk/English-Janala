# English Janala – Vocabulary Learning Website  
🔗 **Live Demo:** https://jubayeralfaruk.github.io/English-Janala/

English Janala is a lightweight vocabulary-learning website built using **pure HTML, CSS, and Vanilla JavaScript**.  
The app loads lessons and vocabularies from a public API and provides pronunciation, search, and detailed modal views.

---

## Features (Vanilla JS Focus)

- 100% **Vanilla JavaScript** (no frameworks)
- Fetch API for dynamic lesson & word loading
- Modal-based word details (meaning, example, synonyms)
- Real-time client-side search
- English pronunciation using `SpeechSynthesisUtterance`
- Responsive UI using Tailwind & DaisyUI
- Fully client-side, no backend required


---

## How to Use

### 1. Open the Website  
Go to: https://jubayeralfaruk.github.io/English-Janala/

### 2. Select a Lesson  
Click any lesson button (Lesson-1, Lesson-2...).  
Words load from:  
`https://openapi.programming-hero.com/api/level/:id`

### 3. Learn Vocabulary  
Each card shows:
- Word  
- Meaning  
- Pronunciation text  
- Info button  
- Speaker button  

### 4. Play Pronunciation  
Click the speaker icon.  
Uses:
```js
speechSynthesis.speak(new SpeechSynthesisUtterance(word));
