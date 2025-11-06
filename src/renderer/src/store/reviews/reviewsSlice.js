const reviewsSlice = (set, get) => {
  const userReviews = {
    reviews: null,
    setReviews: (data) => {
      set(() => ({
        reviews: data,
      }));
    },
    clearReviews: () => {
      set(() => ({
        reviews: null,
      }));
    },
  };

  const viewing = {
    viewReview: null,
    setViewReview: (data) => {
      set(() => ({
        viewReview: data,
      }));
    },
    closeViewReview: () => {
      set(() => ({
        viewReview: null,
      }));
    },
  };

  const fetchTrigger = {
    reviewsFetchTrigger: false,
    setReviewsFetchTrigger: () => {
      set((state) => ({
        reviewsFetchTrigger: !state.reviewsFetchTrigger,
      }));
    },
  };

  return {
    ...userReviews,
    ...viewing,
    ...fetchTrigger,
  };
};

export default reviewsSlice;
