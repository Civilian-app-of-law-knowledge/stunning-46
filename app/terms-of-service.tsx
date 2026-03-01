import { ScrollView, Text, View } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { getHeadingA11yProps } from "@/lib/accessibility";

export default function TermsOfService() {
  return (
    <ScreenContainer>
      <ScrollView className="flex-1">
        <View className="p-4 max-w-3xl mx-auto">
          <Text className="text-3xl font-bold text-foreground mb-6" {...getHeadingA11yProps("Terms of Service", 1)}>
            Terms of Service
          </Text>
          
          <Text className="text-sm text-muted mb-6">Last Updated: February 17, 2026</Text>

          <View className="space-y-6">
            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Acceptance of Terms", 2)}>
                Acceptance of Terms
              </Text>
              <Text className="text-base text-foreground mb-3">
                By accessing and using Civilian Law of Knowledge, you accept and agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our services.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Educational Purpose Only", 2)}>
                Educational Purpose Only
              </Text>
              <Text className="text-base text-foreground mb-3">
                This app provides general legal information for educational purposes only. It does not constitute legal advice 
                and should not be relied upon as such. Always consult with a qualified attorney for legal matters specific to your situation.
              </Text>
              <Text className="text-base text-foreground mb-3">
                We are not a law firm, and using this app does not create an attorney-client relationship.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Use of Services", 2)}>
                Use of Services
              </Text>
              <Text className="text-base font-semibold text-foreground mb-2">You agree to:</Text>
              <Text className="text-base text-foreground mb-2">• Use the app lawfully and responsibly</Text>
              <Text className="text-base text-foreground mb-2">• Not misuse or attempt to harm our services</Text>
              <Text className="text-base text-foreground mb-2">• Not use automated systems to access our services</Text>
              <Text className="text-base text-foreground mb-3">• Respect the rights and privacy of others</Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Third-Party Links and Content", 2)}>
                Third-Party Links and Content
              </Text>
              <Text className="text-base text-foreground mb-3">
                Our app contains links to third-party websites and resources. We are not responsible for the content, 
                accuracy, or practices of these external sites. Use them at your own discretion.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("AI Assistant Disclaimer", 2)}>
                AI Assistant Disclaimer
              </Text>
              <Text className="text-base text-foreground mb-3">
                Our AI assistant provides general information based on publicly available data. Responses:
              </Text>
              <Text className="text-base text-foreground mb-2">• May not be current or accurate</Text>
              <Text className="text-base text-foreground mb-2">• Should not be considered legal advice</Text>
              <Text className="text-base text-foreground mb-2">• Must be verified with official sources</Text>
              <Text className="text-base text-foreground mb-3">• Are for educational purposes only</Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Information Accuracy", 2)}>
                Information Accuracy
              </Text>
              <Text className="text-base text-foreground mb-3">
                While we strive to provide accurate and up-to-date information, we make no warranties about:
              </Text>
              <Text className="text-base text-foreground mb-2">• Completeness or accuracy of content</Text>
              <Text className="text-base text-foreground mb-2">• Reliability of third-party data sources</Text>
              <Text className="text-base text-foreground mb-3">• Availability of external links and resources</Text>
              <Text className="text-base text-foreground mb-3">
                Always verify information with official sources and legal professionals.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Limitation of Liability", 2)}>
                Limitation of Liability
              </Text>
              <Text className="text-base text-foreground mb-3">
                To the fullest extent permitted by law, Civilian Law of Knowledge shall not be liable for any:
              </Text>
              <Text className="text-base text-foreground mb-2">• Indirect, incidental, or consequential damages</Text>
              <Text className="text-base text-foreground mb-2">• Loss of data, profits, or opportunities</Text>
              <Text className="text-base text-foreground mb-2">• Reliance on information provided</Text>
              <Text className="text-base text-foreground mb-3">• Actions taken based on app content</Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Privacy", 2)}>
                Privacy
              </Text>
              <Text className="text-base text-foreground mb-3">
                Your use of our services is also governed by our Privacy Policy. Please review it to understand 
                our data practices.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Modifications", 2)}>
                Modifications
              </Text>
              <Text className="text-base text-foreground mb-3">
                We reserve the right to modify these Terms of Service at any time. Changes will be effective 
                upon posting. Your continued use constitutes acceptance of modified terms.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Termination", 2)}>
                Termination
              </Text>
              <Text className="text-base text-foreground mb-3">
                We may terminate or suspend access to our services immediately, without notice, for any reason, 
                including breach of these Terms.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Governing Law", 2)}>
                Governing Law
              </Text>
              <Text className="text-base text-foreground mb-3">
                These Terms shall be governed by and construed in accordance with applicable federal and state laws, 
                without regard to conflict of law provisions.
              </Text>
            </View>

            <View>
              <Text className="text-xl font-semibold text-foreground mb-3" {...getHeadingA11yProps("Contact", 2)}>
                Contact
              </Text>
              <Text className="text-base text-foreground mb-3">
                For questions about these Terms of Service, please contact us through the app&apos;s support features.
              </Text>
            </View>

            <View className="mt-6 p-4 bg-surface rounded-lg border border-border">
              <Text className="text-base text-foreground font-semibold mb-2">Important Notice</Text>
              <Text className="text-sm text-muted">
                This app is for informational and educational purposes only. It does not create an attorney-client 
                relationship. For legal advice specific to your situation, always consult with a qualified attorney.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
