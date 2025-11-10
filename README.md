# Spotify Queue - Raycast Extension

A simple Raycast extension that allows you to search for songs and add them to your Spotify queue.

## Features

- Search for songs on Spotify
- Add songs to your Spotify queue with a single action
- OAuth authentication for secure access

## Setup

### 1. Create a Spotify App

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account
3. Click "Create an App"
4. Fill in the app details:
   - App name: "Raycast Spotify Queue" (or any name you prefer)
   - App description: "Queue songs from Raycast"
   - Redirect URI: `https://raycast.com/redirect?packageName=Extension`
5. Click "Create"
6. Copy the **Client ID** from your app dashboard

### 2. Configure the Extension

1. Open `src/spotify-api.ts`
2. Replace `YOUR_SPOTIFY_CLIENT_ID` with your actual Client ID from step 1

### 3. Add Icons (Optional)

Create or add the following icons to the root directory:
- `command-icon.png` - Icon for the command (ideally 512x512px)
- `spotify-icon.png` - Spotify logo for OAuth (ideally 512x512px)

You can download Spotify icons from their [brand resources](https://developer.spotify.com/documentation/design).

### 4. Install Dependencies

```bash
npm install
```

### 5. Run the Extension

```bash
npm run dev
```

## Usage

1. Open Raycast
2. Type "Queue Song" or just "queue"
3. Start typing the name of the song you want to queue
4. Select the song from the results
5. Press Enter to add it to your Spotify queue

## Requirements

- An active Spotify account (Premium recommended for full playback control)
- Spotify app must be open and playing on at least one device

## Troubleshooting

- **"Failed to add to queue"**: Make sure Spotify is open and actively playing on a device
- **Authentication errors**: Re-authenticate by removing and re-adding the extension in Raycast
- **No search results**: Check your internet connection and Spotify API status

## License

MIT
