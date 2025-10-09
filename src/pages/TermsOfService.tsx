import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const TermsOfService = () => {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <article className="prose prose-slate dark:prose-invert max-w-none">
          <h1>Terms of Service</h1>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

          <section>
            <h2>Agreement to Terms</h2>
            <p>
              By accessing or using UMCHA (the "Service"), whether through our web application or iOS app, you agree to be bound 
              by these Terms of Service ("Terms"). If you disagree with any part of these terms, you may not access the Service.
            </p>
          </section>

          <section>
            <h2>Description of Service</h2>
            <p>
              UMCHA is a fashion super app that provides users with a unified platform to manage their fashion purchases across 
              multiple retailers. The Service includes:
            </p>
            <ul>
              <li>Order tracking and management from various fashion retailers</li>
              <li>AI-powered personal shopping assistance</li>
              <li>Shipping notifications and delivery tracking</li>
              <li>Fashion insights and recommendations</li>
            </ul>
          </section>

          <section>
            <h2>Email Access and Permissions</h2>
            <h3>Consent to Access</h3>
            <p>
              By using UMCHA, you grant us read-only access to your email for the purpose of extracting order and shipping 
              information from fashion retailers. This access is optional but required for the core functionality of our Service.
            </p>

            <h3>Scope of Access</h3>
            <p>Our email access is strictly limited to:</p>
            <ul>
              <li>Reading order confirmation emails</li>
              <li>Reading shipping notification emails</li>
              <li>Processing order details and tracking information</li>
            </ul>

            <h3>What We Don't Do</h3>
            <p>We explicitly do NOT:</p>
            <ul>
              <li>Store your email content or messages</li>
              <li>Send emails on your behalf</li>
              <li>Delete or modify your emails</li>
              <li>Access personal correspondence unrelated to orders</li>
              <li>Share your email data with third parties for marketing purposes</li>
            </ul>

            <h3>Revoking Access</h3>
            <p>
              You may revoke email access at any time through your account settings. Note that revoking access will limit 
              certain features of the Service.
            </p>
          </section>

          <section>
            <h2>User Accounts</h2>
            <p>
              When you create an account with us, you must provide accurate, complete, and current information. You are 
              responsible for safeguarding your account credentials and for any activities or actions under your account.
            </p>
            <p>
              You must immediately notify us of any unauthorized use of your account or any other breach of security.
            </p>
          </section>

          <section>
            <h2>Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the Service for any illegal purpose or in violation of any laws</li>
              <li>Attempt to gain unauthorized access to the Service or related systems</li>
              <li>Interfere with or disrupt the Service or servers</li>
              <li>Use any automated system to access the Service</li>
              <li>Impersonate any person or entity</li>
              <li>Collect or store personal data about other users</li>
            </ul>
          </section>

          <section>
            <h2>Intellectual Property</h2>
            <p>
              The Service and its original content, features, and functionality are owned by UMCHA and are protected by 
              international copyright, trademark, patent, trade secret, and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2>Third-Party Retailers</h2>
            <p>
              UMCHA aggregates information from various fashion retailers. We are not responsible for the products, services, 
              or practices of these third-party retailers. Your purchases are subject to the terms and conditions of the 
              respective retailers.
            </p>
          </section>

          <section>
            <h2>Limitation of Liability</h2>
            <p>
              UMCHA shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting 
              from your use of or inability to use the Service, including but not limited to:
            </p>
            <ul>
              <li>Loss of data or order information</li>
              <li>Delayed or missed deliveries</li>
              <li>Errors in order tracking</li>
              <li>Service interruptions or technical issues</li>
            </ul>
          </section>

          <section>
            <h2>Disclaimer of Warranties</h2>
            <p>
              The Service is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, either express 
              or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or 
              non-infringement.
            </p>
          </section>

          <section>
            <h2>Data Accuracy</h2>
            <p>
              While we strive to provide accurate order tracking and information, we do not guarantee the accuracy, completeness, 
              or timeliness of the data extracted from your emails or provided by retailers. Always verify important order details 
              directly with the retailer.
            </p>
          </section>

          <section>
            <h2>Termination</h2>
            <p>
              We may terminate or suspend your account and access to the Service immediately, without prior notice or liability, 
              for any reason, including if you breach these Terms. Upon termination, your right to use the Service will immediately cease.
            </p>
          </section>

          <section>
            <h2>Changes to Terms</h2>
            <p>
              We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at 
              least 30 days' notice prior to any new terms taking effect. Continued use of the Service after changes become 
              effective constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section>
            <h2>Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with applicable laws, without regard to its conflict 
              of law provisions.
            </p>
          </section>

          <section>
            <h2>Contact Information</h2>
            <p>
              If you have any questions about these Terms, please contact us at:
            </p>
            <p>
              <strong>Email:</strong> legal@umcha.com
            </p>
          </section>
        </article>
      </div>
    </main>
  );
};

export default TermsOfService;
