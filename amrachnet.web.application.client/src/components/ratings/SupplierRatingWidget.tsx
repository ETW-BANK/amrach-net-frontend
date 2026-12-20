import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Star } from "lucide-react";
import { supplierRatingService } from "@/api/supplierRatingService";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

export default function SupplierRatingWidget({ supplierId }: { supplierId: number }) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState("");

  const { data: ratings = [] } = useQuery({
    queryKey: ["supplier", supplierId, "ratings"],
    queryFn: () => supplierRatingService.list(supplierId),
    retry: false,
  });

  const rateMutation = useMutation({
    mutationFn: () => supplierRatingService.rate(supplierId, score, comment || undefined),
    onSuccess: () => {
      toast.success("Rating submitted");
      queryClient.invalidateQueries({ queryKey: ["supplier", supplierId, "ratings"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product"] });
      setComment("");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  const avg = ratings.length ? ratings.reduce((s, r) => s + r.score, 0) / ratings.length : 0;

  return (
    <Card className="p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Supplier Ratings</h2>
        {ratings.length === 0 ? (
          <p className="text-sm text-muted-foreground mt-1">
            No ratings yet. Be the first to rate this supplier.
          </p>
        ) : (
          <div className="flex items-center gap-2 mt-2">
            <span className="text-2xl font-semibold">{avg.toFixed(1)}</span>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className={`h-5 w-5 ${
                    n <= Math.round(avg) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              ({ratings.length} {ratings.length === 1 ? "review" : "reviews"})
            </span>
          </div>
        )}
      </div>

      {user ? (
        <div className="space-y-2 border-t pt-4">
          <div className="text-sm font-medium">Rate this supplier</div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" onClick={() => setScore(n)} aria-label={`${n} stars`}>
                <Star
                  className={`h-6 w-6 ${
                    n <= score ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                  }`}
                />
              </button>
            ))}
          </div>
          <Textarea
            placeholder="Share your experience (optional)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={2}
          />
          <Button onClick={() => rateMutation.mutate()} disabled={rateMutation.isPending}>
            {rateMutation.isPending ? "Submitting…" : "Submit rating"}
          </Button>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground border-t pt-4">
          Sign in to rate this supplier.
        </p>
      )}

      {ratings.length > 0 && (
        <div className="space-y-3 border-t pt-4">
          {ratings.map((r) => (
            <div key={r.id} className="text-sm border-b pb-3 last:border-b-0">
              <div className="flex items-center gap-2">
                <span className="font-medium">{r.ratedByUserName || "Buyer"}</span>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-3.5 w-3.5 ${
                        n <= r.score ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
              </div>
              {r.comment && <p className="text-muted-foreground mt-1">{r.comment}</p>}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}