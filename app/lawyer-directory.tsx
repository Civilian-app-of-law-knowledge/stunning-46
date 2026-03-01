import { ScrollView, Text, View, TouchableOpacity, Linking, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState, useRef } from "react";
import {
  STATE_BAR_ASSOCIATIONS,
  PRO_BONO_RESOURCES,
  LAWYER_SEARCH_AGGREGATORS,
  PRICE_RANGES,
  SPECIALTIES,
  PRICE_TIERS,
  RED_FLAGS,
  GREEN_FLAGS,
} from "@/data/lawyer-directory-data";

// ── PD vs Private (kept from original) ─────────────────────────────────
const PD_VS_PRIVATE = [
  { aspect: "Cost", pd: "Free (court-appointed)", private: "$2,000 - $50,000+ depending on case" },
  { aspect: "Caseload", pd: "Very high (often 100+ cases)", private: "Lower, more time per case" },
  { aspect: "Experience", pd: "Often very experienced in criminal law", private: "Varies — check their track record" },
  { aspect: "Choice", pd: "You don't choose who you get", private: "You pick your attorney" },
  { aspect: "Resources", pd: "Limited budget for investigators/experts", private: "Can hire experts and investigators" },
  { aspect: "Availability", pd: "May be hard to reach", private: "Generally more accessible" },
  { aspect: "Local Knowledge", pd: "Excellent — they're in court daily", private: "Varies by attorney" },
  { aspect: "Quality", pd: "Many are excellent but overworked", private: "Varies widely — research carefully" },
];

const QUESTIONS_TO_ASK = [
  "How many cases like mine have you handled?",
  "What were the outcomes?",
  "Will you personally handle my case or pass it to an associate?",
  "What is your fee structure? Any hidden costs?",
  "How often will you update me on my case?",
  "Are you willing to go to trial if needed?",
  "What's your honest assessment of my case?",
  "Can I speak to former clients as references?",
];

type ActiveSection = 'search' | 'pro-bono' | 'pricing' | 'vetting';

export default function LawyerDirectoryScreen() {
  const router = useRouter();
  const colors = useColors();
  const scrollRef = useRef<ScrollView>(null);

  // ── Search State ─────────────────────────────────────────────────────
  const [zipCode, setZipCode] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [selectedPriceTier, setSelectedPriceTier] = useState("");
  const [activeSection, setActiveSection] = useState<ActiveSection>('search');
  const [showComparison, setShowComparison] = useState(false);
  const [showPricingTable, setShowPricingTable] = useState(false);
  const [stateBarFilter, setStateBarFilter] = useState("");
  const [showAllStateBars, setShowAllStateBars] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const openLink = (url: string) => Linking.openURL(url);

  // ── Filtered State Bar List ──────────────────────────────────────────
  const filteredStateBars = STATE_BAR_ASSOCIATIONS.filter(s =>
    s.state.toLowerCase().includes(stateBarFilter.toLowerCase())
  );
  const displayedStateBars = showAllStateBars ? filteredStateBars : filteredStateBars.slice(0, 10);

  // ── Detect state from zip code (basic mapping) ───────────────────────
  const handleSearch = () => {
    if (zipCode.trim().length >= 3 || selectedState) {
      setHasSearched(true);
    }
  };

  // ── Section Navigation ───────────────────────────────────────────────
  const sections: { id: ActiveSection; label: string; icon: string }[] = [
    { id: 'search', label: 'Find Lawyer', icon: 'magnifyingglass' },
    { id: 'pro-bono', label: 'Free Help', icon: 'heart.fill' },
    { id: 'pricing', label: 'Pricing', icon: 'dollarsign.circle' },
    { id: 'vetting', label: 'Vetting', icon: 'checkmark.shield' },
  ];

  return (
    <ScreenContainer>
      <ScrollView ref={scrollRef} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        <View className="p-4">
          {/* Back Button */}
          <TouchableOpacity onPress={() => router.back()} className="flex-row items-center mb-4" activeOpacity={0.7}>
            <IconSymbol name="chevron.left" size={24} color={colors.primary} />
            <Text className="ml-1 text-base" style={{ color: colors.primary }}>Back</Text>
          </TouchableOpacity>

          {/* Hero */}
          <View className="bg-primary/10 rounded-2xl p-5 mb-5">
            <Text className="text-2xl font-bold text-foreground mb-2">Find the Right Lawyer</Text>
            <Text className="text-muted text-sm leading-relaxed">
              Search by zip code, county, price range, and specialty. Find top-rated attorneys, pro bono help, and know exactly what to look for.
            </Text>
          </View>

          {/* Section Tabs */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-5" contentContainerStyle={{ paddingRight: 8 }}>
            {sections.map((sec) => (
              <TouchableOpacity
                key={sec.id}
                className="mr-2 px-4 py-2.5 rounded-xl flex-row items-center"
                style={{
                  backgroundColor: activeSection === sec.id ? colors.primary : colors.surface,
                  borderWidth: 1,
                  borderColor: activeSection === sec.id ? colors.primary : colors.border,
                }}
                onPress={() => {
                  setActiveSection(sec.id);
                  scrollRef.current?.scrollTo({ y: 0, animated: true });
                }}
                activeOpacity={0.7}
              >
                <IconSymbol name={sec.icon as any} size={16} color={activeSection === sec.id ? '#FFFFFF' : colors.muted} />
                <Text className="text-sm font-semibold ml-2" style={{ color: activeSection === sec.id ? '#FFFFFF' : colors.muted }}>
                  {sec.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* ════════════════════════════════════════════════════════════
              SECTION: FIND A LAWYER
          ════════════════════════════════════════════════════════════ */}
          {activeSection === 'search' && (
            <>
              {/* Search Fields */}
              <View className="bg-surface rounded-xl border border-border p-4 mb-4">
                <Text className="text-foreground font-bold text-lg mb-3">Search by Location</Text>
                
                {/* Zip Code */}
                <Text className="text-muted text-xs font-semibold mb-1 uppercase">Zip Code</Text>
                <View className="bg-background rounded-xl border border-border overflow-hidden mb-3">
                  <View className="flex-row items-center px-4">
                    <IconSymbol name="mappin" size={16} color={colors.muted} />
                    <TextInput
                      className="flex-1 py-3 px-3 text-base text-foreground"
                      placeholder="Enter your zip code (e.g., 90210)"
                      placeholderTextColor={colors.muted}
                      value={zipCode}
                      onChangeText={setZipCode}
                      keyboardType="number-pad"
                      maxLength={5}
                    />
                    {zipCode.length > 0 && (
                      <TouchableOpacity onPress={() => { setZipCode(''); setHasSearched(false); }} activeOpacity={0.7}>
                        <IconSymbol name="xmark.circle.fill" size={16} color={colors.muted} />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                {/* State Selector */}
                <Text className="text-muted text-xs font-semibold mb-1 uppercase">State</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3" contentContainerStyle={{ paddingRight: 8 }}>
                  {["All States", "CA", "TX", "FL", "NY", "PA", "IL", "OH", "GA", "NC", "MI", "NJ", "VA", "WA", "AZ", "MA", "TN", "IN", "MO", "MD", "WI", "CO", "MN", "SC", "AL", "LA", "KY", "OR", "OK", "CT", "UT", "IA", "NV", "AR", "MS", "KS", "NM", "NE", "ID", "WV", "HI", "NH", "ME", "MT", "RI", "DE", "SD", "ND", "AK", "VT", "WY"].map((s) => (
                    <TouchableOpacity
                      key={s}
                      className="mr-2 px-3 py-2 rounded-lg"
                      style={{
                        backgroundColor: selectedState === s ? colors.primary : colors.background,
                        borderWidth: 1,
                        borderColor: selectedState === s ? colors.primary : colors.border,
                      }}
                      onPress={() => setSelectedState(selectedState === s ? "" : s)}
                      activeOpacity={0.7}
                    >
                      <Text className="text-xs font-semibold" style={{ color: selectedState === s ? '#FFFFFF' : colors.muted }}>{s}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                {/* Specialty */}
                <Text className="text-muted text-xs font-semibold mb-1 uppercase">Specialty</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3" contentContainerStyle={{ paddingRight: 8 }}>
                  {SPECIALTIES.map((sp) => (
                    <TouchableOpacity
                      key={sp}
                      className="mr-2 px-3 py-2 rounded-lg"
                      style={{
                        backgroundColor: selectedSpecialty === sp ? colors.primary : colors.background,
                        borderWidth: 1,
                        borderColor: selectedSpecialty === sp ? colors.primary : colors.border,
                      }}
                      onPress={() => setSelectedSpecialty(sp)}
                      activeOpacity={0.7}
                    >
                      <Text className="text-xs font-semibold" style={{ color: selectedSpecialty === sp ? '#FFFFFF' : colors.muted }}>{sp}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                {/* Price Tier */}
                <Text className="text-muted text-xs font-semibold mb-1 uppercase">Budget</Text>
                <View className="flex-row flex-wrap mb-3">
                  {PRICE_TIERS.map((tier) => (
                    <TouchableOpacity
                      key={tier.id}
                      className="mr-2 mb-2 px-3 py-2 rounded-lg"
                      style={{
                        backgroundColor: selectedPriceTier === tier.id ? (tier.id === 'free' ? colors.success : colors.primary) : colors.background,
                        borderWidth: 1,
                        borderColor: selectedPriceTier === tier.id ? (tier.id === 'free' ? colors.success : colors.primary) : colors.border,
                      }}
                      onPress={() => setSelectedPriceTier(selectedPriceTier === tier.id ? "" : tier.id)}
                      activeOpacity={0.7}
                    >
                      <Text className="text-xs font-semibold" style={{ color: selectedPriceTier === tier.id ? '#FFFFFF' : colors.muted }}>
                        {tier.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Search Button */}
                <TouchableOpacity
                  className="py-3.5 rounded-xl items-center"
                  style={{ backgroundColor: colors.primary }}
                  onPress={handleSearch}
                  activeOpacity={0.8}
                >
                  <Text className="text-base font-semibold text-white">Search Lawyers</Text>
                </TouchableOpacity>
              </View>

              {/* Search Results - Smart Links to Directories */}
              {hasSearched && (
                <View className="mb-4">
                  <Text className="text-foreground font-bold text-lg mb-1">Search Results</Text>
                  <Text className="text-muted text-sm mb-3">
                    {'Top-rated lawyer directories for '}
                    {selectedSpecialty !== "All" ? selectedSpecialty : "Criminal Defense"}
                    {zipCode ? ` near ${zipCode}` : ""}
                    {selectedState && selectedState !== "All States" ? ` in ${selectedState}` : ""}
                  </Text>

                  {LAWYER_SEARCH_AGGREGATORS.map((agg, i) => (
                    <TouchableOpacity
                      key={i}
                      className="bg-surface rounded-xl border border-border mb-3 p-4"
                      onPress={() => openLink(agg.searchUrl(zipCode || "10001", selectedSpecialty))}
                      activeOpacity={0.7}
                    >
                      <View className="flex-row items-center justify-between mb-1">
                        <Text className="text-foreground font-bold text-base">{agg.name}</Text>
                        <View style={{ backgroundColor: colors.primary + "20", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 }}>
                          <Text style={{ color: colors.primary, fontSize: 10, fontWeight: "700" }}>{agg.ratingSystem}</Text>
                        </View>
                      </View>
                      <Text className="text-muted text-sm mb-2">{agg.desc}</Text>
                      <View className="bg-background rounded-lg p-2 mb-2 border border-border">
                        <Text className="text-xs font-semibold" style={{ color: colors.primary }}>TIP: {agg.tip}</Text>
                      </View>
                      <View className="flex-row items-center">
                        <IconSymbol name="arrow.up.right" size={14} color={colors.primary} />
                        <Text className="text-sm ml-1 font-medium" style={{ color: colors.primary }}>Search on {agg.name}</Text>
                      </View>
                    </TouchableOpacity>
                  ))}

                  {/* State Bar Lookup for Selected State */}
                  {selectedState && selectedState !== "All States" && (() => {
                    const bar = STATE_BAR_ASSOCIATIONS.find(b => b.abbr === selectedState);
                    if (!bar) return null;
                    return (
                      <View className="bg-primary/10 rounded-xl p-4 mb-3 border border-primary/20">
                        <Text className="text-foreground font-bold text-base mb-2">{bar.state} State Bar Association</Text>
                        <TouchableOpacity onPress={() => openLink(bar.url)} className="flex-row items-center mb-2" activeOpacity={0.7}>
                          <IconSymbol name="arrow.up.right" size={14} color={colors.primary} />
                          <Text className="text-sm ml-2 font-medium" style={{ color: colors.primary }}>Verify Lawyer License</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => Linking.openURL(`tel:${bar.phone.replace(/[^0-9]/g, '')}`)} className="flex-row items-center mb-2" activeOpacity={0.7}>
                          <IconSymbol name="phone.fill" size={14} color={colors.primary} />
                          <Text className="text-sm ml-2 font-medium" style={{ color: colors.primary }}>{bar.phone}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => openLink(bar.proBono)} className="flex-row items-center" activeOpacity={0.7}>
                          <IconSymbol name="heart.fill" size={14} color={colors.success} />
                          <Text className="text-sm ml-2 font-medium" style={{ color: colors.success }}>Free Legal Help in {bar.state}</Text>
                        </TouchableOpacity>
                      </View>
                    );
                  })()}
                </View>
              )}

              {/* State Bar Directory */}
              <View className="mb-4">
                <Text className="text-foreground font-bold text-lg mb-1">State Bar Associations</Text>
                <Text className="text-muted text-sm mb-3">Verify any lawyer's license and find referral services</Text>
                
                <View className="bg-surface rounded-xl border border-border overflow-hidden mb-3">
                  <View className="flex-row items-center px-4">
                    <IconSymbol name="magnifyingglass" size={16} color={colors.muted} />
                    <TextInput
                      className="flex-1 py-3 px-3 text-sm text-foreground"
                      placeholder="Filter states..."
                      placeholderTextColor={colors.muted}
                      value={stateBarFilter}
                      onChangeText={(t) => { setStateBarFilter(t); setShowAllStateBars(false); }}
                      autoCapitalize="words"
                    />
                  </View>
                </View>

                {displayedStateBars.map((bar, i) => (
                  <View key={i} className="bg-surface rounded-xl p-3 mb-2 border border-border">
                    <View className="flex-row items-center justify-between mb-1">
                      <View className="flex-row items-center flex-1">
                        <View className="w-8 h-8 rounded-full items-center justify-center mr-3" style={{ backgroundColor: colors.primary + '15' }}>
                          <Text className="text-xs font-bold" style={{ color: colors.primary }}>{bar.abbr}</Text>
                        </View>
                        <Text className="text-sm font-semibold text-foreground">{bar.state}</Text>
                      </View>
                    </View>
                    <View className="ml-11 flex-row flex-wrap">
                      <TouchableOpacity onPress={() => openLink(bar.url)} className="flex-row items-center mr-4 mb-1" activeOpacity={0.7}>
                        <IconSymbol name="arrow.up.right" size={12} color={colors.primary} />
                        <Text className="text-xs ml-1" style={{ color: colors.primary }}>Find Lawyer</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => Linking.openURL(`tel:${bar.phone.replace(/[^0-9]/g, '')}`)} className="flex-row items-center mr-4 mb-1" activeOpacity={0.7}>
                        <IconSymbol name="phone.fill" size={12} color={colors.primary} />
                        <Text className="text-xs ml-1" style={{ color: colors.primary }}>{bar.phone}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => openLink(bar.proBono)} className="flex-row items-center mb-1" activeOpacity={0.7}>
                        <IconSymbol name="heart.fill" size={12} color={colors.success} />
                        <Text className="text-xs ml-1" style={{ color: colors.success }}>Pro Bono</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}

                {!showAllStateBars && filteredStateBars.length > 10 && (
                  <TouchableOpacity className="py-3 items-center" onPress={() => setShowAllStateBars(true)} activeOpacity={0.7}>
                    <Text className="text-sm font-medium" style={{ color: colors.primary }}>
                      {'Show All ' + filteredStateBars.length + ' State Bars'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </>
          )}

          {/* ════════════════════════════════════════════════════════════
              SECTION: FREE LEGAL HELP / PRO BONO
          ════════════════════════════════════════════════════════════ */}
          {activeSection === 'pro-bono' && (
            <>
              {/* Featured Free Resources */}
              <View className="bg-success/10 rounded-xl p-4 border border-success/30 mb-4">
                <Text className="text-foreground font-bold text-lg mb-1">Free Legal Help</Text>
                <Text className="text-muted text-sm mb-3">
                  You don't have to pay to get help. These are trusted, verified resources for free legal assistance.
                </Text>
                {PRO_BONO_RESOURCES.filter(r => r.featured).map((res, i) => (
                  <TouchableOpacity
                    key={i}
                    className="bg-surface rounded-xl p-4 mb-3 border border-border"
                    onPress={() => openLink(res.url)}
                    activeOpacity={0.7}
                  >
                    <View className="flex-row items-center mb-1">
                      <View className="w-8 h-8 rounded-full items-center justify-center mr-3" style={{ backgroundColor: colors.success + '20' }}>
                        <IconSymbol name="heart.fill" size={16} color={colors.success} />
                      </View>
                      <View className="flex-1">
                        <Text className="text-foreground font-bold text-sm">{res.name}</Text>
                        <Text className="text-muted text-xs">{res.desc}</Text>
                      </View>
                      <IconSymbol name="arrow.up.right" size={16} color={colors.success} />
                    </View>
                  </TouchableOpacity>
                ))}
              </View>

              {/* More Free Resources */}
              <Text className="text-foreground font-bold text-lg mb-3">More Free Resources</Text>
              {PRO_BONO_RESOURCES.filter(r => !r.featured).map((res, i) => (
                <TouchableOpacity
                  key={i}
                  className="bg-surface rounded-xl p-4 mb-3 border border-border flex-row items-center"
                  onPress={() => openLink(res.url)}
                  activeOpacity={0.7}
                >
                  <View className="w-10 h-10 rounded-full items-center justify-center mr-3" style={{ backgroundColor: colors.primary + '20' }}>
                    <IconSymbol name="arrow.up.right" size={20} color={colors.primary} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-foreground font-semibold text-base">{res.name}</Text>
                    <Text className="text-muted text-sm">{res.desc}</Text>
                  </View>
                  <IconSymbol name="chevron.right" size={18} color={colors.muted} />
                </TouchableOpacity>
              ))}

              {/* State-Specific Pro Bono */}
              <View className="mt-4 mb-4">
                <Text className="text-foreground font-bold text-lg mb-1">Pro Bono by State</Text>
                <Text className="text-muted text-sm mb-3">Each state has dedicated free legal aid programs</Text>
                
                <View className="bg-surface rounded-xl border border-border overflow-hidden mb-3">
                  <View className="flex-row items-center px-4">
                    <IconSymbol name="magnifyingglass" size={16} color={colors.muted} />
                    <TextInput
                      className="flex-1 py-3 px-3 text-sm text-foreground"
                      placeholder="Filter states..."
                      placeholderTextColor={colors.muted}
                      value={stateBarFilter}
                      onChangeText={(t) => { setStateBarFilter(t); setShowAllStateBars(false); }}
                      autoCapitalize="words"
                    />
                  </View>
                </View>

                {displayedStateBars.map((bar, i) => (
                  <TouchableOpacity
                    key={i}
                    className="bg-surface rounded-xl p-3 mb-2 border border-border flex-row items-center"
                    onPress={() => openLink(bar.proBono)}
                    activeOpacity={0.7}
                  >
                    <View className="w-8 h-8 rounded-full items-center justify-center mr-3" style={{ backgroundColor: colors.success + '15' }}>
                      <Text className="text-xs font-bold" style={{ color: colors.success }}>{bar.abbr}</Text>
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-semibold text-foreground">{bar.state} Free Legal Aid</Text>
                      <Text className="text-xs text-muted">State bar pro bono program</Text>
                    </View>
                    <IconSymbol name="arrow.up.right" size={16} color={colors.success} />
                  </TouchableOpacity>
                ))}

                {!showAllStateBars && filteredStateBars.length > 10 && (
                  <TouchableOpacity className="py-3 items-center" onPress={() => setShowAllStateBars(true)} activeOpacity={0.7}>
                    <Text className="text-sm font-medium" style={{ color: colors.primary }}>
                      {'Show All ' + filteredStateBars.length + ' States'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* Qualify for Free Help */}
              <View className="bg-surface rounded-xl p-4 border border-border mb-4">
                <Text className="text-foreground font-bold text-base mb-2">Do You Qualify for Free Help?</Text>
                <Text className="text-muted text-sm leading-relaxed mb-2">
                  Most free legal aid programs are based on income. You may qualify if:
                </Text>
                {[
                  "Your income is below 125-200% of the federal poverty level",
                  "You are facing criminal charges and cannot afford an attorney (6th Amendment right)",
                  "You are a veteran, senior citizen, or person with disabilities",
                  "You are a victim of domestic violence or human trafficking",
                  "You are facing eviction, foreclosure, or loss of benefits",
                ].map((item, i) => (
                  <View key={i} className="flex-row mb-2">
                    <Text className="text-sm mr-2" style={{ color: colors.success }}>{'•'}</Text>
                    <Text className="text-sm text-muted flex-1">{item}</Text>
                  </View>
                ))}
              </View>
            </>
          )}

          {/* ════════════════════════════════════════════════════════════
              SECTION: PRICING
          ════════════════════════════════════════════════════════════ */}
          {activeSection === 'pricing' && (
            <>
              {/* Price Tiers Overview */}
              <View className="bg-surface rounded-xl border border-border p-4 mb-4">
                <Text className="text-foreground font-bold text-lg mb-3">What Lawyers Cost</Text>
                <Text className="text-muted text-sm mb-3 leading-relaxed">
                  Prices vary widely by case type, location, and attorney experience. Here are realistic ranges so you know what to expect.
                </Text>
                {PRICE_TIERS.map((tier, i) => (
                  <View key={i} className="bg-background rounded-xl p-3 mb-2 border border-border">
                    <View className="flex-row items-center justify-between mb-1">
                      <Text className="text-foreground font-semibold text-sm">{tier.label}</Text>
                      <Text className="text-xs font-bold" style={{ color: tier.id === 'free' ? colors.success : colors.primary }}>{tier.range}</Text>
                    </View>
                    <Text className="text-muted text-xs">{tier.desc}</Text>
                  </View>
                ))}
              </View>

              {/* Detailed Price Table */}
              <TouchableOpacity
                className="bg-surface rounded-xl border border-border p-4 mb-4"
                onPress={() => setShowPricingTable(!showPricingTable)}
                activeOpacity={0.7}
              >
                <View className="flex-row items-center justify-between">
                  <Text className="text-foreground font-bold text-lg">Price by Case Type</Text>
                  <IconSymbol name={showPricingTable ? "chevron.up" : "chevron.down"} size={20} color={colors.muted} />
                </View>
                <Text className="text-muted text-sm mt-1">Detailed cost breakdown for common charges</Text>

                {showPricingTable && (
                  <View className="mt-3">
                    {PRICE_RANGES.map((row, i) => (
                      <View key={i} className="bg-background rounded-xl p-3 mb-2 border border-border">
                        <Text className="text-foreground font-semibold text-sm mb-1">{row.caseType}</Text>
                        <View className="flex-row items-center mb-1">
                          <Text className="text-xs text-muted">Low: </Text>
                          <Text className="text-xs font-bold" style={{ color: colors.success }}>{row.low}</Text>
                          <Text className="text-xs text-muted">{'  |  Avg: '}</Text>
                          <Text className="text-xs font-bold" style={{ color: colors.primary }}>{row.avg}</Text>
                          <Text className="text-xs text-muted">{'  |  High: '}</Text>
                          <Text className="text-xs font-bold" style={{ color: colors.error }}>{row.high}</Text>
                        </View>
                        <Text className="text-xs text-muted">{row.notes}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </TouchableOpacity>

              {/* Payment Tips */}
              <View className="bg-primary/10 rounded-xl p-4 border border-primary/20 mb-4">
                <Text className="text-foreground font-bold text-base mb-2">Money-Saving Tips</Text>
                {[
                  "Always get the fee structure in writing before hiring",
                  "Ask about payment plans — many attorneys offer them",
                  "Flat-fee arrangements are often better than hourly billing",
                  "Ask what's included vs. extra (court appearances, filings, expert witnesses)",
                  "Don't assume expensive = better — check their actual track record",
                  "Consult with 2-3 lawyers before deciding (most offer free consultations)",
                  "Consider legal aid or public defenders if you qualify — many are excellent",
                ].map((tip, i) => (
                  <View key={i} className="flex-row mb-2">
                    <Text className="text-sm mr-2" style={{ color: colors.primary }}>{'•'}</Text>
                    <Text className="text-sm text-muted flex-1 leading-relaxed">{tip}</Text>
                  </View>
                ))}
              </View>
            </>
          )}

          {/* ════════════════════════════════════════════════════════════
              SECTION: VETTING
          ════════════════════════════════════════════════════════════ */}
          {activeSection === 'vetting' && (
            <>
              {/* Green Flags */}
              <View className="bg-success/10 rounded-xl p-4 border border-success/30 mb-4">
                <Text className="text-foreground font-bold text-lg mb-2">What to Look For (Green Flags)</Text>
                {GREEN_FLAGS.map((flag, i) => (
                  <View key={i} className="flex-row mb-2">
                    <Text className="text-sm mr-2" style={{ color: colors.success }}>{'+'}</Text>
                    <Text className="text-sm text-muted flex-1 leading-relaxed">{flag}</Text>
                  </View>
                ))}
              </View>

              {/* Red Flags */}
              <View className="bg-error/10 rounded-xl p-4 border border-error/30 mb-4">
                <Text className="text-foreground font-bold text-lg mb-2">Red Flags to Avoid</Text>
                {RED_FLAGS.map((flag, i) => (
                  <View key={i} className="flex-row mb-2">
                    <Text className="text-sm mr-2" style={{ color: colors.error }}>{'!'}</Text>
                    <Text className="text-sm text-muted flex-1 leading-relaxed">{flag}</Text>
                  </View>
                ))}
              </View>

              {/* Questions to Ask */}
              <View className="bg-warning/10 border border-warning/30 rounded-xl p-4 mb-4">
                <Text className="text-foreground font-bold text-base mb-2">Questions to Ask Before Hiring</Text>
                {QUESTIONS_TO_ASK.map((q, i) => (
                  <View key={i} className="flex-row mb-2">
                    <Text className="text-sm mr-2" style={{ color: colors.warning }}>?</Text>
                    <Text className="text-muted text-sm flex-1">{q}</Text>
                  </View>
                ))}
              </View>

              {/* PD vs Private */}
              <TouchableOpacity
                className="bg-surface rounded-xl border border-border p-4 mb-4"
                onPress={() => setShowComparison(!showComparison)}
                activeOpacity={0.7}
              >
                <View className="flex-row items-center justify-between">
                  <Text className="text-foreground font-bold text-lg">Public Defender vs Private Attorney</Text>
                  <IconSymbol name={showComparison ? "chevron.up" : "chevron.down"} size={20} color={colors.muted} />
                </View>
                {showComparison && (
                  <View className="mt-3">
                    {PD_VS_PRIVATE.map((row, i) => (
                      <View key={i} className="mb-3 border-b border-border pb-3">
                        <Text className="font-bold text-sm mb-1" style={{ color: colors.primary }}>{row.aspect}</Text>
                        <View className="flex-row">
                          <View className="flex-1 mr-2">
                            <Text className="text-muted text-xs font-semibold">Public Defender:</Text>
                            <Text className="text-muted text-xs">{row.pd}</Text>
                          </View>
                          <View className="flex-1">
                            <Text className="text-muted text-xs font-semibold">Private Attorney:</Text>
                            <Text className="text-muted text-xs">{row.private}</Text>
                          </View>
                        </View>
                      </View>
                    ))}
                  </View>
                )}
              </TouchableOpacity>

              {/* Verify a Lawyer */}
              <View className="bg-surface rounded-xl p-4 border border-border mb-4">
                <Text className="text-foreground font-bold text-base mb-2">Always Verify Before Hiring</Text>
                <Text className="text-muted text-sm leading-relaxed mb-3">
                  Before paying any attorney, verify their license status and check for disciplinary actions:
                </Text>
                {[
                  { name: "Your State Bar Association", desc: "Check license status, disciplinary history", action: () => setActiveSection('search') },
                ].map((item, i) => (
                  <TouchableOpacity
                    key={i}
                    className="bg-background rounded-lg p-3 mb-2 border border-border flex-row items-center"
                    onPress={item.action}
                    activeOpacity={0.7}
                  >
                    <IconSymbol name="checkmark.shield" size={16} color={colors.primary} />
                    <View className="ml-3 flex-1">
                      <Text className="text-foreground text-sm font-semibold">{item.name}</Text>
                      <Text className="text-muted text-xs">{item.desc}</Text>
                    </View>
                    <IconSymbol name="chevron.right" size={16} color={colors.muted} />
                  </TouchableOpacity>
                ))}
                <TouchableOpacity
                  className="bg-background rounded-lg p-3 border border-border flex-row items-center"
                  onPress={() => openLink("https://www.americanbar.org/groups/bar_services/resources/state_local_bar_associations/")}
                  activeOpacity={0.7}
                >
                  <IconSymbol name="arrow.up.right" size={16} color={colors.primary} />
                  <View className="ml-3 flex-1">
                    <Text className="text-foreground text-sm font-semibold">ABA State Bar Directory</Text>
                    <Text className="text-muted text-xs">Find your state bar association</Text>
                  </View>
                  <IconSymbol name="chevron.right" size={16} color={colors.muted} />
                </TouchableOpacity>
              </View>
            </>
          )}

          {/* Disclaimer */}
          <View className="bg-surface rounded-xl p-4">
            <Text className="text-muted text-xs text-center leading-relaxed">
              This directory is for informational purposes only. We do not endorse any specific attorney. 
              Always verify credentials with your state bar association before hiring. 
              Pricing data is approximate and varies by location.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
