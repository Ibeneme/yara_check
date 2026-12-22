import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, DollarSign, Banknote } from "lucide-react";

interface PaymentMethodSelectorProps {
  amount: number;
  onSelectMethod: (method: 'stripe' | 'paystack' | 'flutterwave') => void;
  onCancel: () => void;
  isProcessing: boolean;
}

const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  amount,
  onSelectMethod,
  onCancel,
  isProcessing
}) => {
  return (
    <div className="fixed inset-0 bg-ink/60 backdrop-blur-sm flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4">
        <CardHeader>
          <CardTitle className="text-center">Choose Payment Method</CardTitle>
          <p className="text-center text-muted-foreground">
            Payment required: ${(amount / 100).toFixed(2)}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={() => onSelectMethod('paystack')}
            disabled={isProcessing}
            className="tile-mint h-16 w-full justify-start hover:opacity-90"
          >
            <div className="flex items-center space-x-3">
              <DollarSign className="h-6 w-6" />
              <div className="text-left">
                <div className="font-semibold">Pay with Paystack</div>
                <div className="text-sm opacity-90">USD ${(amount / 100).toFixed(2)}</div>
              </div>
            </div>
          </Button>

          <Button
            onClick={() => onSelectMethod('flutterwave')}
            disabled={isProcessing}
            className="tile-peach h-16 w-full justify-start hover:opacity-90"
          >
            <div className="flex items-center space-x-3">
              <Banknote className="h-6 w-6" />
              <div className="text-left">
                <div className="font-semibold">Pay with Flutterwave</div>
                <div className="text-sm opacity-90">USD ${(amount / 100).toFixed(2)}</div>
              </div>
            </div>
          </Button>
          
          <Button
            onClick={() => onSelectMethod('stripe')}
            disabled={isProcessing}
            className="tile-lavender h-16 w-full justify-start hover:opacity-90"
          >
            <div className="flex items-center space-x-3">
              <CreditCard className="h-6 w-6" />
              <div className="text-left">
                <div className="font-semibold">Pay with Stripe</div>
                <div className="text-sm opacity-90">USD ${(amount / 100).toFixed(2)}</div>
              </div>
            </div>
          </Button>
          
          <Button
            onClick={onCancel}
            disabled={isProcessing}
            variant="ghost"
            className="w-full"
          >
            Cancel
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentMethodSelector;