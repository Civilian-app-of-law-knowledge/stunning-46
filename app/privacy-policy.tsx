import { ScrollView, Text, View } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { getHeadingA11yProps } from "@/lib/accessibility";

export default function PrivacyPolicy() {
  return (
    <ScreenContainer>
      <ScrollView className="flex-1">
        <View className="p-4 max-w-3xl mx-auto">
          <Text className="text-3xl font-bold text-foreground mb-6" {...getHeadingA11yProps("Privacy Policy", 1)}>
            Privacy Policy
          </Text>
          
          <Text className="text-sm text-muted mb-6">Last Updated: February 17, 2026</Text>

          <View className="space-y-6">
            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Introduction", 2)}>
                Introduction
              </Text>
              <Text className="text-base text-foreground mb-3">
                Civilian Law of Knowledge (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and website.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Information We Collect", 2)}>
                Information We Collect
              </Text>
              <Text className="text-base font-semibold text-foreground mb-2">Personal Information</Text>
              <Text className="text-base text-foreground mb-3">
                We may collect personal information that you voluntarily provide, including:
              </Text>
              <Text className="text-base text-foreground mb-2">• Search queries (inmate names, case numbers)</Text>
              <Text className="text-base text-foreground mb-2">• Case information you choose to store (encrypted locally on your device)</Text>
              <Text className="text-base text-foreground mb-2">• Questions asked to our AI assistant</Text>
              <Text className="text-base text-foreground mb-3">• Device information for app functionality</Text>
              
              <Text className="text-base font-semibold text-foreground mb-2">Automatically Collected Information</Text>
              <Text className="text-base text-foreground mb-2">• Usage data and analytics</Text>
              <Text className="text-base text-foreground mb-2">• Device type and operating system</Text>
              <Text className="text-base text-foreground mb-3">• App performance metrics</Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("How We Use Your Information", 2)}>
                How We Use Your Information
              </Text>
              <Text className="text-base text-foreground mb-2">We use the collected information to:</Text>
              <Text className="text-base text-foreground mb-2">• Provide and maintain our services</Text>
              <Text className="text-base text-foreground mb-2">• Improve user experience and app functionality</Text>
              <Text className="text-base text-foreground mb-2">• Respond to AI assistant queries</Text>
              <Text className="text-base text-foreground mb-2">• Send notifications (with your permission)</Text>
              <Text className="text-base text-foreground mb-3">• Analyze usage patterns to improve our services</Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Data Storage and Security", 2)}>
                Data Storage and Security
              </Text>
              <Text className="text-base text-foreground mb-3">
                • Case information is encrypted and stored locally on your device
              </Text>
              <Text className="text-base text-foreground mb-3">
                • We use industry-standard security measures to protect your data
              </Text>
              <Text className="text-base text-foreground mb-3">
                • We do not sell your personal information to third parties
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Third-Party Services", 2)}>
                Third-Party Services
              </Text>
              <Text className="text-base text-foreground mb-3">
                Our app links to third-party services (inmate lookup portals, legal resources, etc.). 
                We are not responsible for the privacy practices of these external sites. 
                We encourage you to review their privacy policies.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Your Rights", 2)}>
                Your Rights
              </Text>
              <Text className="text-base text-foreground mb-2">You have the right to:</Text>
              <Text className="text-base text-foreground mb-2">• Access your personal information</Text>
              <Text className="text-base text-foreground mb-2">• Delete your locally stored data</Text>
              <Text className="text-base text-foreground mb-2">• Opt-out of notifications</Text>
              <Text className="text-base text-foreground mb-3">• Request data correction</Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Children's Privacy", 2)}>
                Children&apos;s Privacy
              </Text>
              <Text className="text-base text-foreground mb-3">
                Our service is not directed to individuals under 13. We do not knowingly collect 
                personal information from children under 13.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Changes to This Policy", 2)}>
                Changes to This Policy
              </Text>
              <Text className="text-base text-foreground mb-3">
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new policy on this page and updating the &quot;Last Updated&quot; date.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Contact Us", 2)}>
                Contact Us
              </Text>
              <Text className="text-base text-foreground mb-3">
                If you have questions about this Privacy Policy, please contact us through the app&apos;s 
                support features or visit our website.
              </Text>
            </View>

            <View className="mt-6 p-4 bg-surface rounded-lg border border-border">
              <Text className="text-base text-foreground font-semibold mb-2">Legal Disclaimer</Text>
              <Text className="text-sm text-muted">
                Civilian Law of Knowledge is not a law firm and does not provide legal advice. 
                This information is educational only. Always consult a qualified attorney for legal matters.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
