### **Product Requirements Document: Gemini Flashcards**

**1. Overview**

*   **Product Name:** Gemini Flashcards
*   **Mission:** To provide an intuitive and effective vocabulary learning tool that enhances context and retention by leveraging the power of generative AI.
*   **Description:** Gemini Flashcards is an Anki-like web application where users can input a list of words and their definitions. The app transforms this list into an interactive deck of flashcards. For each word, it uses the Google Gemini API to generate a unique example sentence on the fly, helping users understand the word in a real-world context.

**2. User Flow & Core Features**

The application is divided into two primary views: the **Input View** and the **Flashcard View**.

**2.1. Input View (`WordInput.tsx`)**

*   **Objective:** Allow the user to easily input their vocabulary list.
*   **UI Components:**
    *   **Header:** A prominent title "Gemini Flashcards" and a brief instructional subtitle.
    *   **Text Area:** A large, multi-line text input field.
        *   **Placeholder Text:** Clearly instructs the user on the required format: `word : definition`, with each entry on a new line, and provides a multi-word example.
    *   **"Start Studying" Button:**
        *   The primary call-to-action to begin the flashcard session.
        *   This button is **disabled** by default and only becomes active when the user has entered text into the text area.
*   **Functionality:**
    *   **Parsing:** When the user clicks "Start Studying", the application parses the text from the text area.
        *   It splits the input by new lines to get individual entries.
        *   Each line is then split by the first colon (`:`) to separate the word from its definition.
        *   Lines without a colon are ignored.
    *   **Transition:** If at least one valid card is parsed, the application transitions to the Flashcard View.

**2.2. Flashcard View (`App.tsx` & `Flashcard.tsx`)**

*   **Objective:** Provide an interactive and engaging interface for studying the flashcards.
*   **UI Components:**
    *   **Header Controls:**
        *   **"New List" Button (`ResetIcon`):** Allows the user to discard the current deck and return to the Input View to start over.
        *   **Progress Counter:** Displays the current card's position in the deck (e.g., "5 / 20").
    *   **The Flashcard:**
        *   A central card element with a smooth, 3D flip animation.
        *   **Front Side:** Displays the `word` in a large, easy-to-read font.
        *   **Back Side:**
            *   Displays the `definition`.
            *   Below the definition, it shows an example sentence.
            *   While the sentence is being fetched from the Gemini API, a **Loader** animation is displayed.
    *   **Navigation Controls:**
        *   **Previous/Next Buttons (`ArrowLeftIcon`, `ArrowRightIcon`):** Navigate sequentially through the deck. The deck loops from the last card to the first and vice-versa.
        *   **Flip Button (`FlipIcon`):** Flips the card between its front and back faces.
        *   **Shuffle Button (`ShuffleIcon`):** Jumps to a random card in the deck, preventing repetition.
    *   **Footer:** A small, unobtrusive "Powered by Gemini API" credit.
*   **Functionality:**
    *   **State Management:** The main `App` component manages the array of `cards`, the `currentCardIndex`, and the `isFlipped` state.
    *   **Gemini API Integration (`geminiService.ts`):**
        *   An example sentence is fetched **on-demand** only when the user flips a card to its back for the first time in a viewing.
        *   This lazy-loading approach conserves API usage.
        *   The service sends a precisely crafted prompt to the `gemini-2.5-flash` model to ensure a clean, high-quality sentence is returned without extra formatting.
    *   **Card Navigation:**
        *   When the user navigates to a new card (previous, next, or shuffle), the card automatically resets to its front (unflipped) state.

**3. Technical Specifications**

*   **Framework:** React 18 with TypeScript.
*   **Styling:** Tailwind CSS (loaded via CDN).
*   **Dependencies:**
    *   `@google/genai` for Gemini API interaction.
    *   `react`, `react-dom`.
*   **Architecture:**
    *   **Component-Based:** The UI is broken down into reusable components (`WordInput`, `Flashcard`, `Loader`, `icons`).
    *   **Service Layer:** API logic is abstracted into `geminiService.ts`, separating it from the UI components.
    *   **Centralized State:** The main `App.tsx` component acts as the primary state manager.
*   **Environment:** The app runs entirely in the browser, relying on a pre-configured `API_KEY` environment variable for Gemini API authentication.
