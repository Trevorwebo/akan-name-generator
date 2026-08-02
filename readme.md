# Akan Day-Name Finder

Find the Akan day-name given by Ghana's Akan people, based on the day of the week you were born.

## Description

Among the Akan people of Ghana, a child's first name is traditionally determined by the day
of the week on which they were born, not chosen by the parents. This project is a small,
client-side web app that:

- Takes a visitor's birthdate (day, month, year) and gender.
- Validates the input and alerts the user if something is missing or invalid.
- Calculates the day of the week the date fell on using **Zeller's Congruence**.
- Looks up and displays the matching traditional Akan name, along with a short explanation.
- Visualizes the result on an interactive "day wheel" showing all seven day-names.

Built with vanilla HTML, CSS and JavaScript — no frameworks or build tools required.

## Live Site

`https://<your-github-username>.github.io/akan-name-generator/`
*(update this link once the project is deployed to GitHub Pages — see Setup below)*

## Author

- Your Name Here — [GitHub profile link]

## Setup Instructions

### Run it locally

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-github-username>/akan-name-generator.git
   cd akan-name-generator
   ```
2. Open `index.html` directly in your browser, **or** serve it with a local server, e.g.:
   ```bash
   npx serve .
   ```
3. Enter a birthdate and gender in the form and click **Find my day-name**.

### Deploy to GitHub Pages

1. Push the project to a GitHub repository.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set the source to the `main` branch (root folder).
4. Save, then visit the URL GitHub provides (usually appears within a minute).

## Behavior-Driven Development (BDD)

| Feature | Scenario | Given | When | Then |
|---|---|---|---|---|
| Birthdate entry | Valid date submitted | the visitor is on the form | they enter a valid day, month, year and gender, then submit | their Akan day-name is displayed |
| Validation | Missing field | the visitor is on the form | they submit without filling in a field | an alert explains what's missing and no result is shown |
| Validation | Invalid month/day | the visitor is on the form | they enter a month outside 1–12 or a day outside 1–31 (or a non-existent date, e.g. 31 Feb) | an alert explains the date is invalid and no result is shown |
| Gender selection | No gender chosen | the visitor is on the form | they submit without selecting a gender | an alert asks them to choose a gender |
| Day wheel | Result calculated | a result has been calculated | the result section renders | the matching day on the wheel is visually highlighted |
| Reset | Trying another date | a result is showing | the visitor clicks "Try another date" | the form and wheel reset, ready for new input |

## Technologies Used

- HTML5
- CSS3 (custom properties, SVG, responsive layout)
- Vanilla JavaScript (ES6+)
- [Google Fonts](https://fonts.google.com/) — Fraunces & Work Sans
- Git & GitHub Pages for version control and deployment

## How the Calculation Works

The app implements **Zeller's Congruence** for the Gregorian calendar:

```
h = ( DD + floor(13(MM'+1)/5) + YY + floor(YY/4) + floor(CC/4) − 2·CC ) mod 7
```

where `MM'`/`YY` treat January and February as months 13 and 14 of the *previous* year,
`CC` is the century (first two digits of the year), and `YY` is the year within the century.
The result `h` maps to a day of the week (0 = Saturday … 6 = Friday), which is then matched
against the traditional Akan names table:

| Day | Male Name | Female Name |
|---|---|---|
| Sunday | Kwasi | Akosua |
| Monday | Kwadwo | Adwoa |
| Tuesday | Kwabena | Abenaa |
| Wednesday | Kwaku | Akua |
| Thursday | Yaw | Yaa |
| Friday | Kofi | Afua |
| Saturday | Kwame | Ama |

## Contact

For questions or feedback, reach out at: your-email@example.com

## License & Copyright

© 2026 Your Name. This project is released under the [MIT License](https://opensource.org/licenses/MIT).
The Akan day-naming tradition itself belongs to the Akan people of Ghana and is described here
for educational purposes.