import React from 'react';
import './Skeleton.css';

function SkeletonCard() {
  return (
    <div className="eatery-card skeleton-card">
      <div className="card-header">
        <div className="skeleton-line skeleton-title"></div>
        <div className="skeleton-line skeleton-badge"></div>
      </div>
      <div className="skeleton-line skeleton-specialty"></div>
      <div className="card-details">
        <div className="skeleton-line skeleton-detail"></div>
        <div className="skeleton-line skeleton-detail"></div>
      </div>
      <div className="card-footer">
        <div className="skeleton-line skeleton-rating"></div>
        <div className="skeleton-line skeleton-button"></div>
      </div>
    </div>
  );
}

export default SkeletonCard;
