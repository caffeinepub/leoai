# Specification

## Summary
**Goal:** Build LEOAI, a dark-themed AI chat application with login security, simulated AI responses, a description/ideas panel, and an account manager — backed by Motoko stable storage.

**Planned changes:**
- Add a login screen shown before any app content, accepting only hardcoded credentials (username: `Leosebastin2009`, password: `Leo@8941`), with an error message on invalid input and session state held in frontend memory
- Apply a deep black visual theme (#0a0a0a, #111111) with neon cyan/green accents, futuristic/monospace typography, and a layout consisting of a sidebar, header, and main content area with the LEOAI logo/name prominently displayed
- Build an AI chat interface with a scrollable message history, a text input and send button (Enter key supported), and simulated rule-based responses covering coding, math, general knowledge, and app creation ideas; user and AI messages are visually differentiated
- Add a "Description / Ideas" panel in the main interface where the user can type, edit, and save notes; content persists via Motoko backend stable storage
- Add an Account Manager section in the sidebar displaying the logged-in username, a query count, and a functional logout button
- Implement a Motoko backend with stable variables for the description text and query counter, exposing read/update functions for the frontend

**User-visible outcome:** After logging in with the correct credentials, the user can chat with a simulated AI assistant, save personal notes in a description panel, view their account info and query count in the sidebar, and log out — all within a sleek dark-themed interface.
