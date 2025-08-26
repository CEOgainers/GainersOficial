"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

const paymentFormSchema = z.object({
  transactionId: z.string().min(5, {
    message: "Transaction ID must be at least 5 characters.",
  }),
  amount: z.coerce.number().positive({
    message: "Amount must be a positive number.",
  }),
});

type PaymentFormValues = z.infer<typeof paymentFormSchema>;

const PaymentForm = ({ method }: { method: string }) => {
  const { toast } = useToast();
  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: {
      transactionId: "",
      amount: 0,
    },
  });

  function onSubmit(data: PaymentFormValues) {
    console.log(data);
    toast({
      title: "Payment Submitted!",
      description: `Your ${method} payment of ${data.amount} with TrxID ${data.transactionId} is being verified.`,
      variant: "default",
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="transactionId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Transaction ID</FormLabel>
              <FormControl>
                <Input placeholder="e.g., 9C8A7B6D5E" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Amount</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g., 5000" {...field} />
              </FormControl>
              <FormDescription>
                Enter the exact amount you sent.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          Verify Payment
        </Button>
      </form>
    </Form>
  );
};

export default function PaymentVerification() {
  return (
    <Card className="shadow-lg rounded-xl">
      <CardHeader>
        <CardTitle>Manual Payment Verification</CardTitle>
        <CardDescription>Select your payment method and submit details.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="bkash" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="bkash">bKash</TabsTrigger>
            <TabsTrigger value="nagad">Nagad</TabsTrigger>
            <TabsTrigger value="rocket">Rocket</TabsTrigger>
          </TabsList>
          <TabsContent value="bkash" className="pt-4">
            <PaymentForm method="bKash" />
          </TabsContent>
          <TabsContent value="nagad" className="pt-4">
            <PaymentForm method="Nagad" />
          </TabsContent>
          <TabsContent value="rocket" className="pt-4">
            <PaymentForm method="Rocket" />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
