import React from 'react';

const SkeletonLoader = ({ type = 'post' }) => {
  if (type === 'post') {
    return (
      <div className="skeleton-post">
        <div className="skeleton-header"></div>
        <div className="skeleton-image"></div>
        <div className="skeleton-actions"></div>
        <div className="skeleton-caption"></div>
        
        <style jsx>{`
          .skeleton-post {
            background: #141414;
            border-radius: 12px;
            margin-bottom: 2rem;
            overflow: hidden;
            border: 1px solid rgba(255,255,255,0.1);
          }
          
          .skeleton-header {
            height: 60px;
            background: linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
          }
          
          .skeleton-image {
            height: 400px;
            background: linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
          }
          
          .skeleton-actions {
            height: 50px;
            margin: 1rem;
            background: linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
            border-radius: 8px;
          }
          
          .skeleton-caption {
            height: 40px;
            margin: 0 1rem 1rem;
            background: linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%);
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
            border-radius: 8px;
          }
          
          @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `}</style>
      </div>
    );
  }
  
  return null;
};

export default SkeletonLoader;
