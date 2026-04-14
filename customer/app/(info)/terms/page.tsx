"use client";

import { motion } from "framer-motion";
import PageLayout from "@/components/layout/PageLayout";

export default function TermsPage() {
  return (
    <PageLayout>
      <div className="container-ismart py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto prose prose-sm md:prose-base dark:prose-invert">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-6">Terms of Use</h1>
          <p className="text-muted-foreground mb-8">Last updated: April 12, 2026</p>

          <div className="space-y-8 text-foreground leading-relaxed">
            <section>
              <h2 className="text-xl font-bold mb-3">1. Agreement to Terms</h2>
              <p>
                By accessing or using the Bazar Mela platform, you agree to be bound by these Terms of Use and our Privacy Policy. 
                If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-3">2. Use of Service</h2>
              <p>
                Bazar Mela is a B2B wholesale platform. You must be a registered business entity or a verified shopkeeper to use our purchasing or selling features. You agree to provide accurate and complete registration information.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-3">3. Orders and Payments</h2>
              <p>
                All orders are subject to acceptance and availability. Prices are clearly displayed and include GST where applicable. Payment must be made through our approved payment methods. We reserve the right to cancel any order if we suspect fraudulent activity.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-3">4. Delivery and Refunds</h2>
              <p>
                Delivery times are estimated and may vary. Refund requests must be submitted within 48 hours of delivery for damaged or incorrect goods. Our quality assurance team will review requests and process approved refunds within 5-7 business days.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-3">5. Intellectual Property</h2>
              <p>
                All content, logos, trademarks, and features on the Bazar Mela platform are the exclusive property of Bazar Mela or its licensors. You may not use, reproduce, or distribute any content without our prior written consent.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-3">6. Limitation of Liability</h2>
              <p>
                Bazar Mela shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
}
