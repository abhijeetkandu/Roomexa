import { useEffect, useState } from 'react';
import { Card, Spinner, EmptyState, StarRating } from '../../components/common';
import { useAuthStore } from '../../store/authStore';
import { getUserReviews } from '../../api/review.api';
import type { ReviewResponse } from '../../types/review.types';

const MyReviewsPage = () => {
  const user = useAuthStore((state) => state.user);
  const [reviews, setReviews] = useState<ReviewResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        if (!user) return;
        const data = await getUserReviews(user.id || 0);
        setReviews(data);
      } catch (error) {
        console.error('Failed to fetch user reviews', error);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [user]);

  if (loading) return <Spinner mode="fullscreen" label="Loading reviews..." />;

  return (
    <div>
      <h1 style={{ fontSize: '28px', marginBottom: 24 }}>My Reviews</h1>

      {reviews.length === 0 ? (
        <EmptyState 
          title="No reviews yet" 
          description="You haven't left any reviews for your stays yet. Complete a stay to leave a review." 
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: 24 }}>
          {reviews.map((review) => {
            const ratingValue = { 'ONE': 1, 'TWO': 2, 'THREE': 3, 'FOUR': 4, 'FIVE': 5 }[review.rating] || 0;
            return (
              <Card key={review.id} variant="elevated">
                <Card.Body>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <h3 style={{ fontSize: '18px', margin: 0 }}>{review.hotelName}</h3>
                    <StarRating value={ratingValue} showValue={false} />
                  </div>
                  <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0, fontSize: '14px' }}>
                    "{review.review}"
                  </p>
                </Card.Body>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyReviewsPage;
