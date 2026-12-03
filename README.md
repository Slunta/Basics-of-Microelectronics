# Basics of Microelectronics

Free-response practice for the Basics of Microelectronics course. The English question bank contains 80 study prompts derived from BOM Q&A and the exams dated 25 January 2022, 30 January 2026, 17 April 2026, and 9 October 2026. Overlapping prompts were combined, and the bank identifies each prompt’s sources. Twenty questions add material that was absent from BOM Q&A.

## Study modes

- **Practice** shuffles a chosen question set and checks one written response at a time. Feedback shows the question’s rubric and model answer. Compare uncertain results against the rubric and mark the question as understood when appropriate.
- **Exam mode** shuffles a chosen question set and locks each response on submission. Feedback and an estimated rubric score appear after the final question. Each question is worth one point with proportional partial credit.
- **Question bank** supports searches by topic and source. Sketch questions include study diagrams credited to their TU Graz lecture slides. **Progress** tracks checked questions, demonstrated or self-reviewed mastery, and exam scores. Sessions and progress persist in local storage on the device.

The answer checker runs on the device. It uses question-specific concept patterns, common alternative phrasing, and numerical checks for selected MOSFET bias questions. It recognizes many paraphrases and can miss unfamiliar wording or subtle errors. Review the rubric when the automatic assessment is uncertain. Sketch prompts can be answered by describing their labels and relationships in text.

Choose **System**, **Light**, or **Dark** in the **Theme** menu. The choice is saved on the device.

## Web

Use a static server to open the ES modules from `dist/`.

```sh
python3 -m http.server 3000 --directory dist
```

## Android

Install the APK from [GitHub Releases](https://github.com/Slunta/Basics-of-Microelectronics/releases). It bundles the same study tool for offline use and requires Android 6.0 or later with an up-to-date Android System WebView. Browser and Android progress are saved separately.

To build it locally, use JDK 17+ and Android SDK 35.

```sh
cd android
./gradlew assembleDebug
```

The output is `android/app/build/outputs/apk/debug/app-debug.apk`.
