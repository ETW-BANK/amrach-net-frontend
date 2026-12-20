import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Star } from "lucide-react";
import { supplierRatingService } from "@/api/supplierRatingService";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";

interface Props {
  supplierId: number;
  supplierName?: string | null;
  currentRating?: number | null;
}

export default function SupplierRatingInput({ supplierId, supplierName, currentRating }: Props) {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState("");

  const rateMutation = useMutation({
    mutationFn: () => supplierRatingService.rate(supplierId, score, comment || undefined),
    onSuccess: () => {
      toast.success("Rating submitted");
      queryClient.invalidateQueries({ queryKey: ["supplier", supplierId, "ratings"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product"] });
      setOpen(false);
      setComment("");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  return (
    <div className="flex items-center gap-2 text-sm flex-wrap">
      <span className="text-muted-foreground">Supplier:</span>
      <span className="font-medium">{supplierName}</span>

      {currentRating != null && (
        <span className="flex items-center gap-1 text-warning">
          <Star className="h-4 w-4 fill-warning" />
          {currentRating.toFixed(1)}
        </span>
      )}

      {user ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="ml-2"
          onClick={() => setOpen(true)}
        >
          <Star className="h-3.5 w-3.5 mr-1" />
          Rate supplier
        </Button>
      ) : (
        <span className="text-xs text-muted-foreground ml-2">Sign in to rate</span>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rate {supplierName ?? "this supplier"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Your rating</Label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setScore(n)}
                    aria-label={`${n} stars`}
                  >
                    <Star
                      className={`h-7 w-7 ${
                        n <= score ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <Label>Comment (optional)</Label>
              <Textarea
                rows={3}
                placeholder="Share your experience with this supplier"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => rateMutation.mutate()} disabled={rateMutation.isPending}>
              {rateMutation.isPending ? "Submitting…" : "Submit rating"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}