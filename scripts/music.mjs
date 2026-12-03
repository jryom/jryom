const period = "3month";
const user = process.env.LASTFM_USER;

const searchLinks = (query) =>
  `[<img alt="spotify" width="18px" align="texttop" src="assets/spotify.png" />](https://open.spotify.com/search/${query})` +
  ` [<img alt="youtube" width="18px" align="texttop" src="assets/youtube.png" />](https://www.youtube.com/results?search_query=${query})`;

const api = async (method, params = {}) => {
  const query = new URLSearchParams({
    method,
    api_key: process.env.API_KEY,
    format: "json",
    ...params,
  });
  const response = await fetch(
    `https://ws.audioscrobbler.com/2.0/?${query}`,
    { signal: AbortSignal.timeout(30000) }
  );
  if (!response.ok) throw new Error(`Last.fm request failed: ${response.status}`);
  const data = await response.json();
  if (data.error) throw new Error(`Last.fm error: ${data.message}`);
  return data;
};

const tracks = async () => {
  const {
    toptracks: { track },
  } = await api("user.gettoptracks", { user, limit: 10, period });
  if (!Array.isArray(track) || !track.length) throw new Error("No tracks returned");

  const topTracks = track
    .map((item) => {
      const searchQuery = encodeURIComponent(
        item.artist.name + " " + item.name
      ).replace(/[()]/g, (char) => `%${char.charCodeAt(0).toString(16)}`);

      return (
        `&nbsp;&nbsp;${searchLinks(searchQuery)} &nbsp; ` +
        `${`${item.artist.name} - ${item.name}`.replace(
          /(.{40})..+/,
          "$1…"
        ).replace(/[\\`*_{}\[\]<>]/g, "\\$&")}`
      );
    })
    .join("\n\n");

  console.log(topTracks);
};

const artists = async () => {
  const {
    topartists: { artist },
  } = await api("user.gettopartists", { user, limit: 10, period });
  if (!Array.isArray(artist) || !artist.length) throw new Error("No artists returned");

  const topArtists = artist
    .map((item) => {
      const searchQuery = encodeURIComponent(item.name);

      return (
        `&nbsp;&nbsp;${searchLinks(searchQuery)} &nbsp; ` +
        item.name.replace(/[\\`*_{}\[\]<>]/g, "\\$&")
      );
    })
    .join("\n\n");

  console.log(topArtists);
};

if (process.argv.includes("tracks")) {
  tracks();
} else if (process.argv.includes("artists")) {
  artists();
}
