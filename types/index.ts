export type Profile = {
  id: string;
  display_name: string;
  email: string;
  created_at: string;
};

export type Listing = {
  id: string;
  user_id: string;
  title: string;
  description: string;
  created_at: string;
};

export type ListingWithPoster = Listing & {
  poster_name: string;
};
