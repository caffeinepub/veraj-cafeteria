import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAddReview, useReviews } from "@/hooks/useQueries";
import { Loader2, Quote, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          onMouseEnter={() => setHovered(s)}
          onMouseLeave={() => setHovered(0)}
          className="focus:outline-none"
          aria-label={`Rate ${s} stars`}
        >
          <Star
            size={26}
            className={`transition-colors ${
              s <= (hovered || value)
                ? "fill-accent text-accent"
                : "text-foreground/30"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewCard({
  review,
  index,
}: {
  review: {
    reviewerName: string;
    comment: string;
    rating: number;
    date: bigint;
  };
  index: number;
}) {
  const dateStr = new Date(Number(review.date) / 1_000_000).toLocaleDateString(
    "en-IN",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    },
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-2xl p-6 card-lift flex flex-col gap-4"
    >
      {/* Quote icon */}
      <Quote size={20} className="text-primary/40 absolute top-5 right-5" />

      {/* Stars */}
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            size={14}
            className={
              s <= review.rating
                ? "fill-accent text-accent"
                : "text-foreground/20"
            }
          />
        ))}
      </div>

      {/* Comment */}
      <p className="text-sm text-foreground/80 font-body leading-relaxed flex-1 italic">
        "{review.comment}"
      </p>

      {/* Reviewer */}
      <div className="flex items-center justify-between pt-2 border-t border-[oklch(0.2_0_0)]">
        <div>
          <p className="text-sm font-semibold font-display text-foreground">
            {review.reviewerName}
          </p>
          <p className="text-xs text-foreground/40 font-body">{dateStr}</p>
        </div>
        <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-display font-bold text-sm">
          {review.reviewerName[0]}
        </div>
      </div>
    </motion.div>
  );
}

export default function ReviewsSection() {
  const { data: reviews = [], isLoading } = useReviews();
  const addReview = useAddReview();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    reviewerName: "",
    rating: 5,
    comment: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.reviewerName.trim() || !form.comment.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await addReview.mutateAsync(form);
      toast.success("Review submitted! Thank you 🙏");
      setForm({ reviewerName: "", rating: 5, comment: "" });
      setOpen(false);
    } catch {
      toast.error("Failed to submit review. Please try again.");
    }
  };

  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        ).toFixed(1)
      : "4.7";

  return (
    <section id="reviews" className="py-24 bg-[oklch(0.11_0_0)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-xs font-display font-semibold uppercase tracking-widest text-primary/80 mb-3 block">
              Customer Love
            </span>
            <h2 className="section-heading font-display font-black text-4xl sm:text-5xl text-foreground mb-2">
              What They Say
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="font-display font-black text-3xl text-accent">
                {avgRating}
              </span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={16}
                    className={
                      s <= Math.round(Number(avgRating))
                        ? "fill-accent text-accent"
                        : "text-foreground/25"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-foreground/50 font-body">
                ({reviews.length > 0 ? reviews.length : 33}+ reviews)
              </span>
            </div>
          </div>

          {/* Write a review trigger */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                data-ocid="reviews.open_modal_button"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white font-display font-semibold transition-colors btn-glow"
              >
                ✍️ Write a Review
              </Button>
            </DialogTrigger>
            <DialogContent
              data-ocid="reviews.modal"
              className="bg-[oklch(0.13_0_0)] border-[oklch(0.22_0_0)] text-foreground max-w-md"
            >
              <DialogHeader>
                <DialogTitle className="font-display font-black text-xl text-foreground">
                  Share Your Experience
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-5 mt-2">
                <div>
                  <Label
                    htmlFor="reviewer-name"
                    className="text-sm font-display text-foreground/80 mb-1.5 block"
                  >
                    Your Name
                  </Label>
                  <Input
                    id="reviewer-name"
                    data-ocid="reviews.input"
                    value={form.reviewerName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, reviewerName: e.target.value }))
                    }
                    placeholder="e.g. Rahul Sharma"
                    className="bg-[oklch(0.17_0_0)] border-[oklch(0.25_0_0)] text-foreground placeholder:text-foreground/30 focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-display text-foreground/80 mb-1.5 block">
                    Your Rating
                  </Label>
                  <StarRating
                    value={form.rating}
                    onChange={(v) => setForm((p) => ({ ...p, rating: v }))}
                  />
                </div>
                <div>
                  <Label
                    htmlFor="review-comment"
                    className="text-sm font-display text-foreground/80 mb-1.5 block"
                  >
                    Your Review
                  </Label>
                  <Textarea
                    id="review-comment"
                    data-ocid="reviews.textarea"
                    value={form.comment}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, comment: e.target.value }))
                    }
                    placeholder="Tell us about your experience..."
                    rows={4}
                    className="bg-[oklch(0.17_0_0)] border-[oklch(0.25_0_0)] text-foreground placeholder:text-foreground/30 focus:border-primary resize-none"
                    required
                  />
                </div>
                <Button
                  data-ocid="reviews.submit_button"
                  type="submit"
                  disabled={addReview.isPending}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-display font-bold btn-glow"
                >
                  {addReview.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    "Submit Review 🚀"
                  )}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Reviews grid */}
        {isLoading ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            data-ocid="reviews.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-2xl p-6 h-48 animate-pulse"
              />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div
            className="text-center py-12 text-foreground/40"
            data-ocid="reviews.empty_state"
          >
            <p className="text-4xl mb-3">💬</p>
            <p className="font-body">No reviews yet. Be the first!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((r, i) => (
              <ReviewCard key={`${r.reviewerName}-${i}`} review={r} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
