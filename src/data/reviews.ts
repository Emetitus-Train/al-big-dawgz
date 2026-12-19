export type Review = { name: string; text: string; rating?: number };

// Add real customer reviews here. The Reviews section stays hidden until this list has at least one entry.
// Example entry:
//   { name: "Customer name", text: "What the customer said.", rating: 5 },
export const reviews: Review[] = [
  {
    name: "Angela Valdez",
    text: "My fiancé found them on Facebook Marketplace. We are always so leery of mechanics these days. So expensive and never do a good job. When I spoke to the owner on Messenger he was very nice, very polite and professional. Al came out the very next morning, assessed the car and saw that the AC motor was not working, so he replaced it. He also did an oil change and replaced the windshield washer reservoir (we had the part). He got the parts for everything we needed, and the price was not much at all compared to what it would have cost at a mechanic shop. Al is a great worker and the boss is very polite. I definitely recommend them for any of your car needs. I will only be using them from now on.",
  },
  { name: "Gabrielle Nelson", text: "Fast and efficient. Great work." },
  { name: "Gabriel Amos", text: "Changed my spark plugs. They are fast and efficient." },
];

// Shown only while running locally (npm run dev) so you can preview the layout.
export const placeholderReviews: Review[] = [
  { name: "Customer name", text: "Paste a real customer review here. Edit src/data/reviews.ts.", rating: 5 },
  { name: "Customer name", text: "Paste a real customer review here. Edit src/data/reviews.ts.", rating: 5 },
  { name: "Customer name", text: "Paste a real customer review here. Edit src/data/reviews.ts.", rating: 5 },
];
