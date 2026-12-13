import { Link } from "react-router-dom";
import { Shield, ArrowRight, Store } from "lucide-react";
import { Button } from "@/components/ui/button";

export const SupplierShowcase = () => {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Verified Suppliers</h2>
            <p className="text-muted-foreground mt-1">
              Connect with trusted manufacturers and traders
            </p>
          </div>
          <Link
            to="/products"
            className="flex items-center gap-2 text-primary hover:underline font-medium"
          >
            Browse products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="bg-card rounded-lg shadow-card p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
            <Store className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Supplier Directory Coming Soon
          </h3>
          <p className="text-muted-foreground max-w-md mx-auto mb-6">
            We're building a directory of verified suppliers so you can browse by
            industry, location, and rating. In the meantime, explore their products
            on the marketplace.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/products">
              <Button>
                <Shield className="h-4 w-4 mr-2" />
                Browse Products
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="outline">
                Become a Supplier
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};