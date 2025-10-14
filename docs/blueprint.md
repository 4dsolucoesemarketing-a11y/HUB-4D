# **App Name**: Hub4D

## Core Features:

- Add Tool via Link: Users can add tools by pasting a link; Gemini identifies the tool type, suggests an icon and color, and saves it to Firestore.
- Display Interactive Tool Cards: Tools saved in Firestore are rendered as clickable cards, each displaying an icon, name, type, and category color; clicking opens the link in a new tab.
- Delete Tool Button: Allows users to remove incorrectly created tools; the delete icon is visible on hover, and confirmation is required before removing the document from Firestore and the card from the UI, displaying a success toast.
- Intelligent Agent (Gemini): Gemini detects the link type, suggests icons, colors, and categories, and executes commands such as listing finance tools or generating productivity reports, using Firestore API and Apps Script for queries and actions; functions as a tool to assist user interaction.
- Search and Filters: Includes a global search field (name, type, category) and filters for categories such as Design, Dev, Management, Finance, Marketing, AI, and Others.
- Activity Dashboard: Provides a real-time summary: total tools, recent accesses, most used categories, detected inactive links, and automatic logs (via Apps Script).

## Style Guidelines:

- Primary color: Deep blue (#3370FF) to represent technology and intelligence. This provides a professional and calming base.
- Background color: Dark gray (#121417), complementing the deep blue and making interactive elements stand out. Its low saturation ensures it does not distract from the primary color.
- Accent color: Purple (#944BFF), used for interactive elements and highlights. Its increased brightness and saturation create good contrast and draw attention to important UI elements.
- Font: 'Plus Jakarta Sans' sans-serif, for a modern and readable interface; user request.
- Use minimalist icons to represent different tool types and categories. Ensure they are consistent and easily recognizable.
- Implement a card-based layout for displaying tools, making the interface visually organized and easy to navigate.
- Subtle animations on hover and when adding or deleting tools, providing a smooth user experience.