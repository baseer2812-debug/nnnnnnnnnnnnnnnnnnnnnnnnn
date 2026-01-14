import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertOrderSchema } from "@shared/schema";
import { z } from "zod";
import { useCreateOrder } from "@/hooks/use-orders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Droplet } from "lucide-react";
import { motion } from "framer-motion";

// Extend schema for client-side total price handling (though not submitted in request body if not needed, we'll calc it)
// We need to match the schema expected by the mutation
type OrderFormValues = z.infer<typeof insertOrderSchema>;

const BOTTLE_PRICES = {
  "300ml": 7,
  "500ml": 10,
  "1 Litre": 20,
};

export function OrderForm() {
  const { mutate, isPending } = useCreateOrder();
  const [totalPrice, setTotalPrice] = useState(0);

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(insertOrderSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      quantity: 1,
      bottleSize: "1 Litre",
      totalPrice: 20,
    },
  });

  const { watch, setValue } = form;
  const quantity = watch("quantity");
  const bottleSize = watch("bottleSize");

  // Recalculate price when dependencies change
  // Note: We use useEffect or direct calc. React-hook-form watch is reactive.
  // Let's just update the form value directly in a useEffect for simplicity
  
  const calculateTotal = (qty: number, size: string) => {
    const price = BOTTLE_PRICES[size as keyof typeof BOTTLE_PRICES] || 0;
    const total = qty * price;
    setTotalPrice(total);
    setValue("totalPrice", total);
  };

  const onSubmit = (data: OrderFormValues) => {
    mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <section id="order" className="py-24 bg-primary/5 relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
          
          {/* Left Side: Pitch */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 flex flex-col justify-center space-y-6"
          >
            <h2 className="text-4xl font-display font-bold">
              Ready to <br/><span className="text-purple-600">Hydrate?</span>
            </h2>
            <p className="text-muted-foreground">
              Place your order now and enjoy premium quality water delivered straight to your doorstep.
            </p>
            
            <div className="space-y-4 mt-8">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600">
                  <Droplet className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold">Bulk Orders?</p>
                  <p className="text-xs text-muted-foreground">We supply events & offices too!</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-3"
          >
            <Card className="glass-card border-0 shadow-2xl glass-rain">
              <CardHeader>
                <CardTitle className="text-2xl">Place Your Order</CardTitle>
                <CardDescription>Fill in your details below</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        placeholder="John Doe" 
                        className="bg-background/50"
                        {...form.register("name")} 
                      />
                      {form.formState.errors.name && <p className="text-red-500 text-xs">{form.formState.errors.name.message}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        placeholder="+91 98765 43210" 
                        className="bg-background/50"
                        {...form.register("phone")} 
                      />
                      {form.formState.errors.phone && <p className="text-red-500 text-xs">{form.formState.errors.phone.message}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Delivery Address</Label>
                    <Input 
                      id="address" 
                      placeholder="House No, Street, Area, City" 
                      className="bg-background/50"
                      {...form.register("address")} 
                    />
                    {form.formState.errors.address && <p className="text-red-500 text-xs">{form.formState.errors.address.message}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="bottleSize">Bottle Size</Label>
                      <Select 
                        onValueChange={(val) => {
                          setValue("bottleSize", val);
                          calculateTotal(quantity, val);
                        }} 
                        defaultValue={bottleSize}
                      >
                        <SelectTrigger className="bg-background/50">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="300ml">300ml (₹7)</SelectItem>
                          <SelectItem value="500ml">500ml (₹10)</SelectItem>
                          <SelectItem value="1 Litre">1 Litre (₹20)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input 
                        id="quantity" 
                        type="number" 
                        min="1"
                        className="bg-background/50"
                        {...form.register("quantity", { 
                          valueAsNumber: true,
                          onChange: (e) => calculateTotal(parseInt(e.target.value) || 0, bottleSize)
                        })} 
                      />
                    </div>
                  </div>

                  {/* Total Price Display */}
                  <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/20 flex justify-between items-center">
                    <span className="text-sm font-medium text-purple-900/70 dark:text-purple-100/70">Estimated Total</span>
                    <span className="text-2xl font-bold text-purple-600">₹{totalPrice || 20}</span>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg font-bold bg-purple-600 hover:bg-purple-700 text-white hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                    disabled={isPending}
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Confirm Order"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
