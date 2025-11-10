import { Action, ActionPanel, List, showToast, Toast, Icon } from "@raycast/api";
import { useState, useEffect } from "react";
import { authorize, searchTracks, addToQueue, Track } from "./spotify-api";
import { useCachedPromise } from "@raycast/utils";

const RaycastList: any = List;
const RaycastActionPanel: any = ActionPanel;
const RaycastAction: any = Action;

export default function Command() {
  const [searchText, setSearchText] = useState("");
  const [accessToken, setAccessToken] = useState<string>("");

  useEffect(() => {
    async function getToken() {
      try {
        const tokenSet = await authorize();
        if (tokenSet?.accessToken) {
          setAccessToken(tokenSet.accessToken);
        } else {
          showToast({
            style: Toast.Style.Failure,
            title: "Authentication Failed",
            message: "Could not get access token",
          });
        }
      } catch (error) {
        showToast({
          style: Toast.Style.Failure,
          title: "Authentication Failed",
          message: error instanceof Error ? error.message : "Please try again",
        });
      }
    }
    getToken();
  }, []);

  const { data: tracks, isLoading } = useCachedPromise(
    async (query: string, token: string) => {
      if (!query || query.length < 2 || !token) return [];
      return await searchTracks(query, token);
    },
    [searchText, accessToken],
    {
      keepPreviousData: true,
    }
  );

  async function handleQueueTrack(track: Track) {
    try {
      await showToast({
        style: Toast.Style.Animated,
        title: "Adding to queue...",
      });

      await addToQueue(track.uri, accessToken);

      await showToast({
        style: Toast.Style.Success,
        title: "Added to queue",
        message: `${track.name} by ${track.artists.map((a) => a.name).join(", ")}`,
      });
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Failed to add to queue",
        message: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  return (
    <RaycastList
      isLoading={isLoading}
      onSearchTextChange={setSearchText}
      searchBarPlaceholder="Search for a song to queue..."
      searchText={searchText}
      throttle
    >
      {!accessToken ? (
        <RaycastList.EmptyView
          icon={Icon.ExclamationMark}
          title="Authenticating with Spotify..."
          description="Please wait while we connect to your Spotify account"
        />
      ) : searchText.length === 0 ? (
        <RaycastList.EmptyView
          icon={Icon.Music}
          title="Search for a song"
          description="Type to search for songs on Spotify"
        />
      ) : tracks && tracks.length === 0 ? (
        <RaycastList.EmptyView
          icon={Icon.MagnifyingGlass}
          title="No results found"
          description={`No songs found for "${searchText}"`}
        />
      ) : (
        tracks?.map((track) => (
          <RaycastList.Item
            key={track.id}
            title={track.name}
            subtitle={track.artists.map((a) => a.name).join(", ")}
            accessories={[{ text: track.album.name }]}
            icon={track.album.images[0]?.url || Icon.Music}
            actions={
              <RaycastActionPanel>
                <RaycastAction
                  title="Add to Queue"
                  icon={Icon.Plus}
                  onAction={() => handleQueueTrack(track)}
                />
              </RaycastActionPanel>
            }
          />
        ))
      )}
    </RaycastList>
  );
}
