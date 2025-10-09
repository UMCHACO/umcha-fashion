import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const PrivacyPolicy = () => {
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
          <h1>Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

          <section>
            <h2>Introduction</h2>
            <p>
              Welcome to UMCHA ("we," "our," or "us"). We respect your privacy and are committed to protecting your personal data. 
              This privacy policy explains how we collect, use, and safeguard your information when you use our web application and iOS app.
            </p>
          </section>

          <section>
            <h2>Information We Collect</h2>
            <h3>Email Access</h3>
            <p>
              UMCHA requests read-only access to your email for the sole purpose of processing order and shipping information from your fashion purchases. 
              <strong> We do NOT store your emails or email content.</strong> We only extract and save the following processed order information:
            </p>
            <ul>
              <li>Order numbers and tracking information</li>
              <li>Purchase dates and delivery estimates</li>
              <li>Retailer names and order status</li>
              <li>Product details from order confirmations</li>
            </ul>

            <h3>Account Information</h3>
            <p>When you create an account, we collect:</p>
            <ul>
              <li>Email address (for account creation and authentication)</li>
              <li>Name (optional)</li>
              <li>Profile preferences</li>
            </ul>

            <h3>Usage Data</h3>
            <p>We automatically collect certain information about your device and how you interact with our app, including:</p>
            <ul>
              <li>Device type and operating system</li>
              <li>App usage statistics</li>
              <li>Error logs and diagnostic data</li>
            </ul>
          </section>

          <section>
            <h2>How We Use Your Information</h2>
            <p>We use the collected information to:</p>
            <ul>
              <li>Process and display your fashion order information in one unified dashboard</li>
              <li>Provide personalized shopping insights and recommendations</li>
              <li>Improve our services and user experience</li>
              <li>Send important service updates and notifications</li>
              <li>Ensure the security and integrity of our platform</li>
            </ul>
          </section>

          <section>
            <h2>Data Storage and Security</h2>
            <p>
              We implement industry-standard security measures to protect your information. Your processed order data is stored securely 
              and encrypted both in transit and at rest. We retain your information only as long as necessary to provide our services 
              or as required by law.
            </p>
          </section>

          <section>
            <h2>Email Access Permissions</h2>
            <p>
              <strong>Read-Only Access:</strong> UMCHA only requests read-only access to your email. We cannot send, delete, or modify your emails.
            </p>
            <p>
              <strong>Limited Scope:</strong> Our email processing focuses exclusively on order confirmations and shipping notifications from recognized retailers.
            </p>
            <p>
              <strong>No Email Storage:</strong> We do not store the content of your emails. Once order information is extracted, the email content is immediately discarded.
            </p>
          </section>

          <section>
            <h2>Third-Party Services</h2>
            <p>
              We may use third-party service providers to help us operate our platform (such as cloud hosting and analytics). 
              These providers have access only to the information necessary to perform their functions and are obligated to 
              protect your data.
            </p>
          </section>

          <section>
            <h2>Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Revoke email access permissions at any time</li>
              <li>Export your order information</li>
              <li>Opt-out of non-essential communications</li>
            </ul>
          </section>

          <section>
            <h2>Children's Privacy</h2>
            <p>
              UMCHA is not intended for use by individuals under the age of 13. We do not knowingly collect personal 
              information from children under 13.
            </p>
          </section>

          <section>
            <h2>Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. We will notify you of any changes by posting the new 
              privacy policy on this page and updating the "Last updated" date.
            </p>
          </section>

          <section>
            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data practices, please contact us at:
            </p>
            <p>
              <strong>Email:</strong> privacy@umcha.com
            </p>
          </section>
        </article>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
