"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Pricing() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Pricing</h2>
        <p className="text-gray-600 mt-2">Start free or unlock premium career guidance.</p>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          {/* Free Plan */}
          <Card className="shadow-lg border rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl">Free Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">✔ 3-page career report</p>
              <p className="text-gray-600">✔ Basic AI guidance</p>
              <Button className="w-full">Get Started</Button>
            </CardContent>
          </Card>

          {/* Pro Plan */}
          <Card className="shadow-lg border rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl">Pro Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">✔ 6-page detailed report</p>
              <p className="text-gray-600">✔ Personalized career roadmap</p>
              <p className="text-gray-600">✔ AI-powered insights</p>
              <p className="text-gray-600">✔ Chat with AI Career Mentor</p>
              <Button className="w-full">Upgrade Now</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
    