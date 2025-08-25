# Teams AI UI Application

This project is a user interface application that listens to questions during Microsoft Teams meetings and responds with answers using a generative AI model.

## Features

- **Question Listening**: Utilizes the Web Speech API to listen for questions during a Teams meeting.
- **AI Integration**: Sends recognized questions to a generative AI service and retrieves answers.
- **Real-time Display**: Updates the UI with answers in real-time.

## Project Structure

```
teams-ai-ui-app
├── src
│   ├── components
│   │   ├── App.tsx
│   │   ├── QuestionListener.tsx
│   │   └── AnswerDisplay.tsx
│   ├── hooks
│   │   └── useSpeechRecognition.ts
│   ├── services
│   │   └── aiService.ts
│   ├── utils
│   │   └── teamsIntegration.ts
│   ├── index.tsx
│   └── types
│       └── index.ts
├── public
│   └── index.html
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd teams-ai-ui-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the application:
   ```
   npm start
   ```
2. Open your browser and navigate to `http://localhost:3000` to access the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.