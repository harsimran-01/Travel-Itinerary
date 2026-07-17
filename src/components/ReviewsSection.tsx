import React from 'react';
import { Star, User, ThumbsUp } from 'lucide-react';

interface ReviewsSectionProps {
  destination: string;
}

const ReviewsSection: React.FC<ReviewsSectionProps> = ({ destination }) => {
  const reviews = [
    {
      id: 1,
      name: 'Sarah M.',
      rating: 5,
      comment: 'Amazing trip planning! The AI suggestions were spot-on.',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      helpful: 24
    },
    {
      id: 2,
      name: 'David L.',
      rating: 5,
      comment: 'Saved me hours of planning. The routes were perfectly optimized.',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
      helpful: 18
    },
    {
      id: 3,
      name: 'Emma K.',
      rating: 4,
      comment: 'Great recommendations and budget tracking features.',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
      helpful: 12
    }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-white/20">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Star className="h-5 w-5 text-yellow-500" />
        Traveler Reviews
      </h3>
      
      {/* Overall Rating */}
      <div className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="text-3xl font-bold text-yellow-600">4.9</div>
          <div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
              ))}
            </div>
            <p className="text-sm text-gray-600">Based on 2,847 reviews</p>
          </div>
        </div>
      </div>
      
      {/* Individual Reviews */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="border-b border-gray-100 pb-4 last:border-b-0">
            <div className="flex items-start gap-3">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-gray-900 text-sm">{review.name}</span>
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-2">{review.comment}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <ThumbsUp className="h-3 w-3" />
                  <span>{review.helpful} helpful</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-4 py-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
        View All Reviews
      </button>
    </div>
  );
};

export default ReviewsSection;