import React, { useState } from 'react';
import { REVIEWS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { Star, ThumbsUp, CheckCircle, Sparkles, MessageSquare, Plus, X } from 'lucide-react';

export default function ReviewsSection() {
  const [reviewsList, setReviewsList] = useState(REVIEWS);
  const [upvotedIds, setUpvotedIds] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showNotification } = useCart();

  // New review form state
  const [newReview, setNewReview] = useState({
    author: '',
    city: '',
    rating: 5,
    skinType: 'Combination / Sensitive',
    title: '',
    comment: '',
    purchasedItem: 'Rose Gold Radiance Elixir',
  });

  const handleUpvote = (id) => {
    if (upvotedIds[id]) return;
    setUpvotedIds((prev) => ({ ...prev, [id]: true }));
    setReviewsList((prev) =>
      prev.map((r) => (r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
    showNotification('Thank you for validating this review.', 'info');
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.author || !newReview.title || !newReview.comment) {
      showNotification('Please fill in all review fields', 'error');
      return;
    }

    const created = {
      id: `rev_${Date.now()}`,
      author: newReview.author,
      city: newReview.city || 'Mumbai',
      rating: Number(newReview.rating),
      date: 'Just now',
      verifiedBuyer: true,
      skinType: newReview.skinType,
      title: newReview.title,
      comment: newReview.comment,
      helpfulCount: 0,
      purchasedItem: newReview.purchasedItem,
    };

    setReviewsList([created, ...reviewsList]);
    setIsModalOpen(false);
    setNewReview({
      author: '',
      city: '',
      rating: 5,
      skinType: 'Combination / Sensitive',
      title: '',
      comment: '',
      purchasedItem: 'Rose Gold Radiance Elixir',
    });
    showNotification('Your testimonial has been submitted to the NORYAE Circle!');
  };

  return (
    <section id="reviews" className="py-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-dustyRose-500 text-[11px] uppercase tracking-[0.25em] font-semibold mb-2">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Patron Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal-900 tracking-tight">
            Voices of the Inner Circle
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <div className="flex items-center gap-1 justify-end">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-champagne-400 text-champagne-400" />
              ))}
              <span className="font-serif text-lg font-bold text-charcoal-900 ml-1">4.92 / 5.0</span>
            </div>
            <span className="text-xs text-charcoal-400">Based on 1,480+ Verified Patrons</span>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-charcoal-900 text-cream-100 text-xs uppercase tracking-wider font-semibold hover:bg-dustyRose-500 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Share Your Review</span>
          </button>
        </div>
      </div>

      {/* Reviews Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviewsList.map((rev) => (
          <div
            key={rev.id}
            className="bg-white p-6 sm:p-7 rounded-3xl border border-cream-200 shadow-sm flex flex-col justify-between space-y-4 hover:border-dustyRose-300 transition-colors"
          >
            <div>
              {/* Stars & Verified */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-champagne-400 text-champagne-400" />
                  ))}
                </div>
                {rev.verifiedBuyer && (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    <CheckCircle className="w-3 h-3" /> Verified Patron
                  </span>
                )}
              </div>

              {/* Title & Comment */}
              <h3 className="font-serif text-base sm:text-lg text-charcoal-900 font-semibold mb-1.5">
                "{rev.title}"
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
                {rev.comment}
              </p>

              {/* Skin Tag & Product */}
              <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                <span className="px-2.5 py-0.5 rounded-full bg-cream-100 text-charcoal-700 font-medium border border-cream-200">
                  Skin: {rev.skinType}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-dustyRose-50 text-dustyRose-600 font-medium border border-dustyRose-100">
                  {rev.purchasedItem}
                </span>
              </div>
            </div>

            {/* Author Footer & Helpful Vote */}
            <div className="pt-4 border-t border-cream-200 flex items-center justify-between text-xs">
              <div>
                <span className="font-semibold text-charcoal-900">{rev.author}</span>
                <span className="text-charcoal-400 ml-1.5">({rev.city}) • {rev.date}</span>
              </div>

              <button
                onClick={() => handleUpvote(rev.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs transition-colors ${
                  upvotedIds[rev.id]
                    ? 'text-emerald-700 bg-emerald-50'
                    : 'text-charcoal-500 hover:text-charcoal-900 hover:bg-cream-100'
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>Helpful ({rev.helpfulCount})</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm"
          />
          <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-cream-300 z-10 space-y-4">
            <div className="flex items-center justify-between border-b border-cream-200 pb-3">
              <h3 className="font-serif text-xl text-charcoal-900">Share Your Experience</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-charcoal-400 hover:text-charcoal-800 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddReview} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-bold block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priyansha K."
                    value={newReview.author}
                    onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-cream-300 bg-cream-50"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-bold block mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mumbai"
                    value={newReview.city}
                    onChange={(e) => setNewReview({ ...newReview, city: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-cream-300 bg-cream-50"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-bold block mb-1">
                  Rating
                </label>
                <div className="flex gap-2">
                  {[5, 4, 3, 2, 1].map((num) => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setNewReview({ ...newReview, rating: num })}
                      className={`px-3 py-1.5 rounded-lg border flex items-center gap-1 ${
                        newReview.rating === num
                          ? 'bg-charcoal-900 text-cream-100 font-bold'
                          : 'bg-cream-50 text-charcoal-700 border-cream-300'
                      }`}
                    >
                      <span>{num}</span>
                      <Star className="w-3 h-3 fill-champagne-400 text-champagne-400" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-bold block mb-1">
                  Skin Type / Concern
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dry & Dehydrated"
                  value={newReview.skinType}
                  onChange={(e) => setNewReview({ ...newReview, skinType: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-cream-300 bg-cream-50"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-bold block mb-1">
                  Headline
                </label>
                <input
                  type="text"
                  required
                  placeholder="Summarize your results..."
                  value={newReview.title}
                  onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-cream-300 bg-cream-50"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-charcoal-500 font-bold block mb-1">
                  Testimonial
                </label>
                <textarea
                  required
                  rows="3"
                  placeholder="Share details on texture, absorption, and results..."
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-cream-300 bg-cream-50 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-charcoal-900 text-cream-100 font-semibold text-xs uppercase tracking-widest hover:bg-dustyRose-500 transition-colors"
              >
                Publish Testimonial
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
