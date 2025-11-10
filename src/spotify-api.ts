import { OAuth } from "@raycast/api";

const clientId = "1b86a4bbe72f4a2ca8e4919d07263977";

const client = new OAuth.PKCEClient({
  redirectMethod: OAuth.RedirectMethod.Web,
  providerName: "Spotify",
  providerIcon: "assets/spotify-icon.png",
  providerId: "spotify",
  description: "Connect your Spotify account",
});

export const spotify = {
  client,
  clientId,
  scope: "user-modify-playback-state user-read-playback-state",
};

export async function authorize() {
  const tokenSet = await client.getTokens();
  if (tokenSet?.accessToken) {
    return tokenSet;
  }

  const authRequest = await client.authorizationRequest({
    endpoint: "https://accounts.spotify.com/authorize",
    clientId: clientId,
    scope: "user-modify-playback-state user-read-playback-state",
  });

  const { authorizationCode } = await client.authorize(authRequest);

  const tokens = await client.exchangeAuthorizationCode(authorizationCode, {
    endpoint: "https://accounts.spotify.com/api/token",
    clientId: clientId,
  });

  await client.setTokens(tokens);
  return tokens;
}

export interface Track {
  id: string;
  name: string;
  artists: Array<{ name: string }>;
  album: {
    name: string;
    images: Array<{ url: string }>;
  };
  uri: string;
}

export async function searchTracks(query: string, accessToken: string): Promise<Track[]> {
  const response = await fetch(
    `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=10`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Spotify API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.tracks.items;
}

export async function addToQueue(trackUri: string, accessToken: string): Promise<void> {
  const response = await fetch(`https://api.spotify.com/v1/me/player/queue?uri=${encodeURIComponent(trackUri)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || `Failed to add track to queue: ${response.statusText}`);
  }
}
