// Mock data for Cashflow Harlem artist landing page
// This file contains all the placeholder content that will be replaced with real data

export const mockArtistData = {
  // Basic Artist Info
  name: "Cashflow Harlem",
  tagline: "Rapper • Poet • Storyteller",
  subtitle: "From the streets to the stage",
  
  // Social Media
  socialMedia: {
    instagram: "https://instagram.com/cashflowharlem",
    twitter: "https://twitter.com/cashflowharlem",
    tiktok: "https://tiktok.com/@cashflowharlem",
    youtube: "https://youtube.com/@cashflowharlem",
    spotify: "https://open.spotify.com/artist/cashflowharlem",
    appleMusic: "https://music.apple.com/artist/cashflowharlem"
  },
  
  // Contact Information
  contact: {
    email: "booking@cashflowharlem.com",
    bookingEmail: "management@cashflowharlem.com",
    location: "New York, NY",
    phone: "+1 (555) 123-4567"
  },
  
  // Bio Information
  bio: {
    short: "Born and raised in the heart of Harlem, Cashflow Harlem represents the raw authenticity of street poetry combined with the lyrical mastery of modern hip-hop.",
    full: `Born and raised in the heart of Harlem, Cashflow Harlem represents the raw authenticity of street poetry combined with the lyrical mastery of modern hip-hop.

As a rapper, poet, and storyteller, Cashflow brings the untold stories of urban life to center stage, painting vivid pictures with words that resonate deep within the soul.

From intimate poetry sessions to high-energy rap performances, every verse carries the weight of experience and the hope of transformation. His unique blend of conscious rap and street poetry has earned him recognition in the underground hip-hop scene and beyond.

Cashflow's performances are more than just music – they're experiences that connect with audiences on a deeply personal level, bridging the gap between raw street narratives and sophisticated wordplay.`,
    
    stats: {
      yearsActive: "5+",
      performances: "50+",
      tracksReleased: "20+",
      citiesPerformed: "15+"
    }
  },
  
  // Music Data
  tracks: [
    {
      id: 1,
      title: "Streets Tell Stories",
      duration: "3:24",
      featured: true,
      albumArt: "/api/placeholder/300/300",
      releaseDate: "2024-11-15",
      genre: "Hip-Hop/Rap",
      description: "A powerful narrative about urban life and resilience"
    },
    {
      id: 2,
      title: "Harlem Nights",
      duration: "4:12",
      featured: false,
      albumArt: "/api/placeholder/300/300",
      releaseDate: "2024-09-22",
      genre: "Hip-Hop/Rap",
      description: "An introspective journey through the streets of Harlem"
    },
    {
      id: 3,
      title: "Poetry in Motion",
      duration: "2:56",
      featured: false,
      albumArt: "/api/placeholder/300/300",
      releaseDate: "2024-08-10",
      genre: "Spoken Word/Rap",
      description: "A fusion of spoken word poetry and hip-hop beats"
    },
    {
      id: 4,
      title: "Cash Flow Dreams",
      duration: "3:45",
      featured: true,
      albumArt: "/api/placeholder/300/300",
      releaseDate: "2024-12-01",
      genre: "Hip-Hop/Rap",
      description: "Aspirational anthem about pursuing dreams against all odds"
    },
    {
      id: 5,
      title: "Urban Chronicles",
      duration: "4:33",
      featured: false,
      albumArt: "/api/placeholder/300/300",
      releaseDate: "2024-07-18",
      genre: "Hip-Hop/Rap",
      description: "Documentary-style rap about city life and its complexities"
    }
  ],
  
  // Video Content
  videos: [
    {
      id: 1,
      title: "Streets Tell Stories (Official Video)",
      thumbnail: "/api/placeholder/400/225",
      duration: "3:24",
      views: "125K",
      publishDate: "2024-11-15",
      platform: "YouTube",
      description: "Official music video for the hit single Streets Tell Stories"
    },
    {
      id: 2,
      title: "Live Performance - Poetry Night",
      thumbnail: "/api/placeholder/400/225",
      duration: "15:32",
      views: "89K",
      publishDate: "2024-10-28",
      platform: "YouTube",
      description: "Live performance at Harlem Poetry Night featuring exclusive tracks"
    },
    {
      id: 3,
      title: "Behind the Scenes - Studio Sessions",
      thumbnail: "/api/placeholder/400/225",
      duration: "8:45",
      views: "67K",
      publishDate: "2024-10-15",
      platform: "YouTube",
      description: "Exclusive behind-the-scenes footage from recent studio recordings"
    },
    {
      id: 4,
      title: "Harlem Nights (Acoustic Version)",
      thumbnail: "/api/placeholder/400/225",
      duration: "4:18",
      views: "156K",
      publishDate: "2024-09-30",
      platform: "YouTube",
      description: "Stripped-down acoustic version of the popular track Harlem Nights"
    }
  ],
  
  // Upcoming Events/Performances
  upcomingEvents: [
    {
      id: 1,
      title: "Underground Sounds Festival",
      date: "2025-02-15",
      venue: "Brooklyn Music Hall",
      city: "Brooklyn, NY",
      ticketLink: "https://tickets.example.com/underground-sounds",
      type: "Festival"
    },
    {
      id: 2,
      title: "Poetry & Beats Night",
      date: "2025-02-28",
      venue: "Harlem Cultural Center",
      city: "New York, NY",
      ticketLink: "https://tickets.example.com/poetry-beats",
      type: "Intimate Performance"
    },
    {
      id: 3,
      title: "Spring Hip-Hop Showcase",
      date: "2025-03-12",
      venue: "Manhattan Arts Theater",
      city: "New York, NY",
      ticketLink: "https://tickets.example.com/spring-showcase",
      type: "Showcase"
    }
  ],
  
  // Press & Media
  press: [
    {
      id: 1,
      publication: "Hip-Hop Weekly",
      title: "Rising Star Cashflow Harlem Brings Authenticity Back to Rap",
      date: "2024-11-20",
      link: "https://hiphopweekly.com/cashflow-harlem-interview",
      excerpt: "A refreshing voice in hip-hop that stays true to its roots..."
    },
    {
      id: 2,
      publication: "New York Culture",
      title: "The Poetry of the Streets: Cashflow Harlem's Unique Approach",
      date: "2024-10-05",
      link: "https://nyculture.com/cashflow-harlem-profile",
      excerpt: "Blending spoken word with hard-hitting beats..."
    }
  ],
  
  // Image Placeholders (to be replaced with actual images)
  images: {
    logo: "/api/placeholder/200/100",
    heroImage: "/api/placeholder/1920/1080",
    aboutImage: "/api/placeholder/500/600",
    performanceImages: [
      "/api/placeholder/400/300",
      "/api/placeholder/400/300",
      "/api/placeholder/400/300"
    ]
  }
};

// Mock API functions (simulate backend calls)
export const mockAPI = {
  // Get artist data
  getArtistData: () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockArtistData), 500);
    });
  },
  
  // Get tracks
  getTracks: () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockArtistData.tracks), 300);
    });
  },
  
  // Get videos
  getVideos: () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockArtistData.videos), 300);
    });
  },
  
  // Submit contact form
  submitContact: (formData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Contact form submitted:', formData);
        resolve({ success: true, message: 'Message sent successfully!' });
      }, 1000);
    });
  },
  
  // Get upcoming events
  getUpcomingEvents: () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockArtistData.upcomingEvents), 300);
    });
  }
};

export default mockArtistData;