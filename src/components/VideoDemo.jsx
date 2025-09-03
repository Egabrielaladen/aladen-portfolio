import React from 'react';

const VideoDemo = () => {
  const videos = [
    {
      id: "upload-demo",
      title: "Upload Feature Demo",
      videoUrl: "/src/assets/upload.mp4"
    },
    {
      id: "capture-demo", 
      title: "Camera Capture Demo",
      videoUrl: "/src/assets/capture1.mp4"
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="relative z-10 bg-gray-800 bg-opacity-50 backdrop-blur-sm border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-6 py-6 text-center">
          <h1 className="text-3xl font-bold text-white">
            HerbaScan 
            <span className="text-cyan-400 ml-2">Demo Videos</span>
          </h1>
        </div>
      </div>

      {/* Video Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {videos.map((video) => (
            <div key={video.id} className="text-center">
              {/* Video Title */}
              <h3 className="text-xl font-bold text-white mb-4">{video.title}</h3>

              {/* Auto-playing Video */}
              <video 
                className="w-48 h-auto mx-auto rounded-lg shadow-lg"
                autoPlay
                loop
                muted
                playsInline
                src={video.videoUrl}
                style={{outline: 'none'}}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoDemo;