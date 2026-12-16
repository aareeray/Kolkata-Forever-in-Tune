# Kolkata, Forever in Tune

An atmospheric retro music player celebrating classic Bengali melodies and Kolkata's timeless soundtrack (*"A city that always had a soundtrack."*). Built with a full-bleed looping background video, live local clock, curated Bengali classic playlist with artwork, progress scrubber, playback controls (Previous, Play/Pause, Next, Repeat), Spotify playlist link, and HTTP range-streaming audio support.

---

## Screenshots

### Main Retro Player (`Opare Thakbo Ami — Kishore Kumar`)
![Kolkata Forever in Tune Main Player](screenshots/kolkata-retro-player.png)

### Track Switching (`Sei Rate Raat Chilo Poornima — Kishore Kumar`)
![Kolkata Forever in Tune Next Track](screenshots/kolkata-retro-next-track.png)

---

## Key Features

- **Full-Bleed Atmospheric Background:** Looping ambient Kolkata video (`1786447129350824-DkfoH1Py.mp4`) paired with retro typography.
- **Curated Bengali Classics Player:** Displays track artwork, song title, artist/channel, interactive time scrubber, and Previous / Play / Next / Repeat controls.
- **Live Clock & Spotify Integration:** Top bar displays the current local time alongside a direct link to the curated Spotify playlist.
- **Range-Streaming Local Server:** `server.py` supports HTTP `206 Partial Content` byte-range requests for smooth MP4 video and MP3 audio playback.

---

## Project Structure

```text
kolkata-retro/
├── index.html          # Main player page
├── og-image.png        # Social preview image
├── server.py           # Python local HTTP server with MP4/MP3 byte-range support
├── start.bat           # Windows quick launcher
├── assets/             # Background video, audio, thumbnails & scripts
└── screenshots/        # Desktop (1440x900) screenshots
```

---

## Run Locally

### Prerequisites
- **Python 3.8+**

### Start the Server
```bash
python server.py 3160
```
*(Or omit the port argument to default to `http://localhost:3000`.)*

Then open **[http://localhost:3160](http://localhost:3160)** in your browser.
