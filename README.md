# NextAI

NextAI is a React and Express application for asking questions about uploaded PDF files. The frontend provides the upload and chat interface, and the backend loads the PDF, builds embeddings with LangChain, and returns short answers generated with OpenAI.

## Features

- Upload a PDF from the web UI
- Ask questions against the uploaded document
- View the conversation history in the app
- Run the frontend and backend together with one command

## Tech Stack

- React
- Ant Design
- Express
- LangChain
- OpenAI API

## Prerequisites

- Node.js
- npm
- An OpenAI API key

## Setup

1. Install root dependencies:

```bash
npm install
```

2. Install backend dependencies:

```bash
cd server
npm install
cd ..
```

3. Configure the frontend API endpoint in `.env`:

```env
REACT_APP_DOMAIN=http://localhost:5001;
```

4. Configure the OpenAI API key in `server/.env`:

```env
REACT_APP_OPENAI_API_KEY=your_openai_api_key
```

## Development

Start the frontend and backend together with:

```bash
npm run dev
```

This keeps `npm run dev` as the main local development command. The React app runs on `http://localhost:3000` and the Express server runs on `http://localhost:5001`.

## Available Scripts

- `npm run dev`: starts the React app and the Express server together
- `npm start`: starts the React development server only
- `npm run server`: starts the backend server only
- `npm test`: runs the test suite
- `npm run build`: creates a production build

## Project Structure

- `src/`: React application code
- `src/components/`: PDF upload, chat, speech, and answer rendering components
- `server/`: Express API and LangChain logic
- `server/uploads/`: uploaded PDF files

## Usage

1. Run `npm run dev`
2. Open `http://localhost:3000`
3. Upload a PDF
4. Ask a question in the chat input

## Notes

- The backend currently answers questions from the most recently uploaded PDF.
- Uploaded files are stored in `server/uploads/`.
