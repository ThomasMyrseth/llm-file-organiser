# 🤓 Oppgave teknisk intervju

## Bakgrunn

Du har søkt internship/stilling hos **Astar Consulting**, og dette oppgavesettet er laget for å la deg vise hvordan du løser et teknologisk problem i praksis.

Oppgaven fokuserer på **kreativitet** og **forståelse av problemløsning med teknologi**, heller enn dyp spesialisering. Vi ønsker å se hvordan du **planlegger og bygger en enkel løsning ved hjelp av et moderne API**, samtidig som du demonstrerer noe teknisk kompetanse.

---

## 🛠️ Oppgave: Bygg en enkel app med Groq API

- Du har **24 timer** på deg, men vi anbefaler at du bruker maks **3–5 timer effektivt**.
- Målet er å vise **hvordan du angriper et teknisk problem** og **bruker Groq API** på en enkel måte.
- Du kan bruke **FastAPI (Python)**, **NextJS (JavaScript)** eller noe lignende – helst ikke noe helt annet, men vi forbyr det ikke.

**Dette er en individuell oppgave. Du skal ikke levere noe** – i stedet går du gjennom løsningen din med oss i intervjuet. Der viser du koden og forklarer hva du har gjort og hvorfor.

> Du trenger derfor ikke bruke mye tid på dokumentasjon eller deploy – bare sørg for at du kan demonstrere at det fungerer.

---

## 🎯 Hva du skal gjøre

Lag en liten applikasjon som bruker **Groq API** til å løse ett konkret problem.  
Løsningen må gjøre **minst ett API-kall** til Groq, og du må hente din egen (gratis) nøkkel:

👉 [https://console.groq.com](https://console.groq.com)

### Eksempler på funksjonalitet:

- Chatbot med et tydelig tema  
- Tekstoppsummering av tekst, dokumenter, samtaler  
- Idégenerator som gir forslag basert på input  
- Noe kreativt du selv kommer på  

> Du trenger ikke frontend, men det er en fordel med noe slags feedback eller visning av resultat, slik at det er tydelig hva løsningen gjør.

Bruk gjerne verktøy som **GitHub Copilot**, **ChatGPT** eller lignende – det viktigste er at du **forstår hva du har laget og kan forklare det**.

---

## 🧐 I intervjuet ser vi etter:

- Teknisk forståelse  
- Evne til å forstå og løse et konkret problem  
- Refleksjon rundt løsning og valg du har tatt  

---

**Lykke til!**

# Plan
## Problem
Today 43% of the world population is overweight and a larger portion doesnt get necesary exersice. Therefore, there is a great focus on calorie-counting, food-intace moderation and low-energy alternatives.

The issue with the first component is that couting the calories you consume in food is extremely difficult if you make the food yourself. Counting the calories in salad, potato, steak, etc., requires a strong sence of expertice in food and a task to daunting for most.

Several solutions have been proposed, for the most part consisting of apps with predefined decision trees for calories in different produces. For instance, a user might select "vegetable", then "tomato", then "cherry tomato", then guess how many tomatoes they have eaten before the app calcuates the calories based on **numberOfTomatoes * caloriesPerTomato**

### How i came up with the idea
This is in fact a classical bedtime though. My first idea was to make a file-renaming app which would read your file and propose a filename. However, after thinking about my friend, Nicolai, and his struggles of calorie-counting I realised that I could fix a larger problem by addressing this issue.

## Solution
I want to make an AI-powered calorie-counter using Grock.

The app will consist of a UI and a backend. The UI is built with NextJS and backend with flask.

My plan is to make a web-app where the user uploads a foto of their food (taken by their phone) and writes a desciption for it, such as "Big mac from McDonalds Norway", or "Homemade taco-burrito with norwegian produce". The AI wil then analyze the image and present a calorie estimat for the meal, which will be presented in the UI. In order to keep things simple, the app will not hold a memory of the calories (count them), so it is expexted that the user inputs the result into their own calorie-tracking app.