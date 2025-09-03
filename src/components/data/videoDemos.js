export const videoDemos = [
  {
    id: "herbascan-demo",
    title: "HerbaScan - Plant Recognition Demo",
    description: "Complete walkthrough of the AI-powered medicinal plant identification app",
    videoUrl: "", // Add your video URL here
    thumbnail: "/src/assets/upload.mp4", // Optional thumbnail
    duration: "3:45", // Optional duration
    features: [
      "Plant recognition using camera",
      "PDF report generation",
      "Text-to-speech functionality",
      "Bilingual interface demo"
    ],
    projectId: "herbascan" // Link to your project
  },
  // Add more video demos here
  {
    id: "herbascan-preparation-guide",
    title: "HerbaScan - Herbal Preparation Guide",
    description: "Video guide showing how to prepare medicinal herbs identified by the app",
    videoUrl: "/src/assets/capture.mp4", // Add your video URL here
    thumbnail: "/src/assets/herbal-prep-thumb.png",
    duration: "2:30",
    features: [
      "Step-by-step preparation",
      "Safety guidelines",
      "Traditional methods"
    ],
    projectId: "herbascan"
  }
];

// Optional: Helper function to get demos by project
export const getDemosByProject = (projectId) => {
  return videoDemos.filter(demo => demo.projectId === projectId);
};

// Optional: Helper function to get demo by ID
export const getDemoById = (demoId) => {
  return videoDemos.find(demo => demo.id === demoId);
};