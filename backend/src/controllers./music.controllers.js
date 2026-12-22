const musicStudio = {
  name: "Music Studio",
  features: [
    "music-creation",
    "instrument-library",
    "music-timeline-and-editing",
    "your-creations",
    "discover-music",
    "songwriting-centre",
    "vocal-studio",
    "audio-uploads",
    "music-settings",
    "audio-export"
  ],
  instruments: [
    "Talking Drum",
    "Adungu",
    "Endongo",
    "Mbira"
  ]
};

// Get Music Studio information
exports.getMusicStudio = (req, res) => {
  res.json({
    success: true,
    department: "music",
    ...musicStudio
  });
};

// Generate a music project
exports.generateMusic = (req, res) => {
  const {
    prompt,
    genre,
    mood,
    vocals,
    duration,
    tempo,
    settings
  } = req.body;

  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({
      success: false,
      message: "A valid music description is required."
    });
  }

  // Actual AI music generation will be connected here.
  return res.status(503).json({
    success: false,
    department: "music",
    message: "Music generation service is not connected yet.",
    received: {
      prompt: prompt.trim(),
      genre: genre || null,
      mood: mood || null,
      vocals: vocals || null,
      duration: duration || null,
      tempo: tempo || null,
      settings: settings || {}
    }
  });
};
