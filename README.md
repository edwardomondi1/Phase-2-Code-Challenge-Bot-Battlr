# Bot Battlr

Welcome to **Bot Battlr**, the one and only spot in the known universe where you can custom build your own Bot Army!

## Description

This is a React application that allows users to browse through a list of robots, view their details, and enlist them into their army. The app fetches data from a local JSON server and provides an interactive interface for managing a bot army with advanced features like sorting, filtering, and detailed bot specs.

## Features

### Core Features
- View profiles of all available bots in a collection
- Enlist bots into your army (bots can only be enlisted once, and only one bot per class)
- Release bots from your army
- Permanently discharge bots from service (removes from both army and backend)

### Advanced Features
- View detailed bot specifications (BotSpecs component)
- Sort bots by health, damage, or armor
- Filter bots by class (multiple filters can be selected simultaneously)
- Responsive grid layout for bot cards

## Technologies Used

- React
- Vite
- JSON Server
- CSS

## Setup Instructions

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies: `npm install`
4. Start the JSON server: `json-server --watch db.json --port 8001`
5. In a new terminal, start the React app: `npm run dev`
6. Open your browser and go to `http://localhost:5173/`

## API Endpoints

- GET /bots: Fetch all bots
- DELETE /bots/:id: Delete a bot by ID

## Project Structure

```
bot-battlr/
├── src/
│   ├── components/
│   │   ├── BotCollection.jsx
│   │   ├── YourBotArmy.jsx
│   │   ├── BotSpecs.jsx
│   │   └── SortBar.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── db.json
├── package.json
└── README.md
```

## Usage

- **Enlist/Release Bots**: Click on a bot card in the "Available Bots" section to enlist it into your army. Click on a bot card in "Your Bot Army" to release it.
- **View Bot Details**: Click on a bot card to view detailed specifications in the BotSpecs component.
- **Discharge Bots**: Click the red "x" button on a bot in your army to permanently discharge it.
- **Sort Bots**: Use the SortBar to sort bots by health, damage, or armor.
- **Filter Bots**: Use the checkboxes to filter bots by class (you can select multiple classes).

## Contributing

1. Fork the repository
2. Create a new branch for your feature
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
