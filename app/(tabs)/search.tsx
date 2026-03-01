import { useState, useRef } from "react";
import { ScrollView, Text, View, TouchableOpacity, TextInput, Linking, FlatList } from "react-native";
import { useRouter } from "expo-router";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { facilities } from "@/data/legal-content";
import {
  FEDERAL_LAW_PORTALS,
  FEDERAL_CASE_PORTALS,
  FEDERAL_DOCUMENT_PORTALS,
  STATE_STATUTE_PORTALS,
  STATE_COURT_PORTALS,
  LEGAL_STATUS_RESOURCES,
  DOCUMENT_TYPES,
  SEARCH_TIPS,
} from "@/data/legal-search-data";

// ── Keep existing inmate data ──────────────────────────────────────────
const STATE_SEARCH_PORTALS = [
  { state: "Federal (BOP)", url: "https://www.bop.gov/inmateloc/", desc: "All federal prison inmates" },
  { state: "VINELink (Nationwide)", url: "https://www.vinelink.com/", desc: "Victim notification & inmate search" },
  { state: "Alabama", url: "https://doc.alabama.gov/InmateSearch", desc: "AL DOC inmate search" },
  { state: "Alaska", url: "https://www.vinelink.com/#/home/site/1000", desc: "AK inmate search via VINE" },
  { state: "Arizona", url: "https://corrections.az.gov/inmate-search", desc: "AZ DOC inmate search" },
  { state: "Arkansas", url: "https://www.vinelink.com/#/home/site/4000", desc: "AR inmate search via VINE" },
  { state: "California", url: "https://inmatelocator.cdcr.ca.gov/", desc: "CA CDCR inmate locator" },
  { state: "Colorado", url: "https://www.vinelink.com/#/home/site/6000", desc: "CO inmate search via VINE" },
  { state: "Connecticut", url: "https://www.vinelink.com/#/home/site/7000", desc: "CT inmate search via VINE" },
  { state: "Delaware", url: "https://www.vinelink.com/#/home/site/8000", desc: "DE inmate search via VINE" },
  { state: "Florida", url: "http://www.dc.state.fl.us/offenderSearch/", desc: "FL DOC offender search" },
  { state: "Georgia", url: "http://www.dcor.state.ga.us/GDC/OffenderQuery/jsp/OffQryForm.jsp", desc: "GA DOC offender query" },
  { state: "Hawaii", url: "https://www.vinelink.com/#/home/site/12000", desc: "HI inmate search via VINE" },
  { state: "Idaho", url: "https://www.idoc.idaho.gov/content/prisons/offender_search", desc: "ID DOC offender search" },
  { state: "Illinois", url: "https://www.idoc.state.il.us/subsections/search/ISinms2.asp", desc: "IL DOC inmate search" },
  { state: "Indiana", url: "https://www.in.gov/idoc/find-a-facility/offender-locator/", desc: "IN DOC offender locator" },
  { state: "Iowa", url: "https://www.vinelink.com/#/home/site/16000", desc: "IA inmate search via VINE" },
  { state: "Kansas", url: "https://www.vinelink.com/#/home/site/17000", desc: "KS inmate search via VINE" },
  { state: "Kentucky", url: "https://kool.corrections.ky.gov/KOOL/", desc: "KY DOC inmate lookup" },
  { state: "Louisiana", url: "https://doc.louisiana.gov/imprisoned-person-locator/", desc: "LA DOC inmate locator" },
  { state: "Maine", url: "https://www.vinelink.com/#/home/site/20000", desc: "ME inmate search via VINE" },
  { state: "Maryland", url: "https://www.dpscs.state.md.us/inmate/", desc: "MD DPSCS inmate search" },
  { state: "Massachusetts", url: "https://www.vinelink.com/#/home/site/22000", desc: "MA inmate search via VINE" },
  { state: "Michigan", url: "https://mdocweb.state.mi.us/OTIS2/otis2.aspx", desc: "MI DOC OTIS search" },
  { state: "Minnesota", url: "https://coms.doc.state.mn.us/publicviewer", desc: "MN DOC offender search" },
  { state: "Mississippi", url: "https://www.ms.gov/mdoc/inmate/", desc: "MS DOC inmate search" },
  { state: "Missouri", url: "https://doc.mo.gov/offender-search", desc: "MO DOC offender search" },
  { state: "Montana", url: "https://app.mt.gov/conweb/", desc: "MT DOC offender search" },
  { state: "Nebraska", url: "https://www.vinelink.com/#/home/site/28000", desc: "NE inmate search via VINE" },
  { state: "Nevada", url: "https://ofdsearch.doc.nv.gov/", desc: "NV DOC offender search" },
  { state: "New Hampshire", url: "https://www.vinelink.com/#/home/site/30000", desc: "NH inmate search via VINE" },
  { state: "New Jersey", url: "https://www20.state.nj.us/DOC_Inmate/inmatesearch", desc: "NJ DOC inmate search" },
  { state: "New Mexico", url: "https://cd.nm.gov/offender-search/", desc: "NM DOC offender search" },
  { state: "New York", url: "http://nysdoccslookup.doccs.ny.gov/", desc: "NY DOCCS inmate lookup" },
  { state: "North Carolina", url: "https://webapps.doc.state.nc.us/opi/offendersearch.do", desc: "NC DPS offender search" },
  { state: "North Dakota", url: "https://www.vinelink.com/#/home/site/36000", desc: "ND inmate search via VINE" },
  { state: "Ohio", url: "https://appgateway.drc.ohio.gov/OffenderSearch", desc: "OH DRC offender search" },
  { state: "Oklahoma", url: "https://okoffender.doc.ok.gov/", desc: "OK DOC offender lookup" },
  { state: "Oregon", url: "https://docpub.state.or.us/OOS/intro.jsf", desc: "OR DOC offender search" },
  { state: "Pennsylvania", url: "https://inmatelocator.cor.pa.gov/", desc: "PA DOC inmate locator" },
  { state: "Rhode Island", url: "https://www.vinelink.com/#/home/site/40000", desc: "RI inmate search via VINE" },
  { state: "South Carolina", url: "https://public.doc.state.sc.us/scdc-public/", desc: "SC DOC inmate search" },
  { state: "South Dakota", url: "https://doc.sd.gov/adult/lookup/", desc: "SD DOC inmate lookup" },
  { state: "Tennessee", url: "https://apps.tn.gov/foil-app/search.jsp", desc: "TN DOC felony search" },
  { state: "Texas", url: "https://inmate.tdcj.texas.gov/InmateSearch/start.action", desc: "TX TDCJ inmate search" },
  { state: "Utah", url: "https://www.vinelink.com/#/home/site/45000", desc: "UT inmate search via VINE" },
  { state: "Vermont", url: "https://www.vinelink.com/#/home/site/46000", desc: "VT inmate search via VINE" },
  { state: "Virginia", url: "https://vadoc.virginia.gov/offenders/locator/", desc: "VA DOC offender locator" },
  { state: "Washington", url: "https://www.doc.wa.gov/information/inmate-search.htm", desc: "WA DOC inmate search" },
  { state: "West Virginia", url: "https://www.vinelink.com/#/home/site/49000", desc: "WV inmate search via VINE" },
  { state: "Wisconsin", url: "https://appsdoc.wi.gov/lop/", desc: "WI DOC offender locator" },
  { state: "Wyoming", url: "https://www.vinelink.com/#/home/site/51000", desc: "WY inmate search via VINE" },
];

// ── Types ──────────────────────────────────────────────────────────────
type SearchCategory = 'inmates' | 'laws' | 'cases' | 'documents' | 'status';

const CATEGORIES: { id: SearchCategory; label: string; icon: string }[] = [
  { id: 'inmates', label: 'Inmates', icon: 'person.fill' },
  { id: 'laws', label: 'Laws', icon: 'book.fill' },
  { id: 'cases', label: 'Court Cases', icon: 'doc.text' },
  { id: 'documents', label: 'Documents', icon: 'folder.fill' },
  { id: 'status', label: 'Legal Status', icon: 'checkmark.shield' },
];

export default function SearchScreen() {
  const router = useRouter();
  const colors = useColors();
  const [category, setCategory] = useState<SearchCategory>('inmates');
  const [searchQuery, setSearchQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [showAllStates, setShowAllStates] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const getPlaceholder = () => {
    switch (category) {
      case 'inmates': return 'Search by name, docket #, or case #';
      case 'laws': return 'Search by statute # or keyword (e.g., 18 USC 922, assault)';
      case 'cases': return 'Search by case # or party name (e.g., 2:24-cr-00123)';
      case 'documents': return 'Search motions, briefs, orders, opinions...';
      case 'status': return 'Enter case # or name to check status';
    }
  };

  // ── State filtering (used across multiple categories) ────────────────
  const filterStates = <T extends { state: string }>(list: T[]) =>
    list.filter(s => s.state.toLowerCase().includes(stateFilter.toLowerCase()));

  const filteredInmateStates = filterStates(STATE_SEARCH_PORTALS);
  const filteredStatuteStates = filterStates(STATE_STATUTE_PORTALS);
  const filteredCourtStates = filterStates(STATE_COURT_PORTALS);

  const displayedInmateStates = showAllStates ? filteredInmateStates : filteredInmateStates.slice(0, 10);
  const displayedStatuteStates = showAllStates ? filteredStatuteStates : filteredStatuteStates.slice(0, 10);
  const displayedCourtStates = showAllStates ? filteredCourtStates : filteredCourtStates.slice(0, 10);

  const tips = SEARCH_TIPS[category === 'inmates' ? 'cases' : category === 'cases' ? 'cases' : category === 'laws' ? 'laws' : category === 'documents' ? 'documents' : 'status'];

  // ── Render helpers ───────────────────────────────────────────────────
  const renderPortalCard = (item: { name?: string; title?: string; state?: string; desc: string; url: string }, index: number, accentColor?: string) => (
    <TouchableOpacity
      key={index}
      className="bg-surface rounded-xl p-4 mb-3 border border-border flex-row items-center"
      onPress={() => Linking.openURL(item.url)}
      activeOpacity={0.7}
    >
      <View className="w-10 h-10 rounded-full items-center justify-center mr-3" style={{ backgroundColor: (accentColor || colors.primary) + '20' }}>
        <IconSymbol name="arrow.up.right" size={20} color={accentColor || colors.primary} />
      </View>
      <View className="flex-1">
        <Text className="text-base font-semibold text-foreground">{item.name || item.title || item.state}</Text>
        <Text className="text-sm text-muted" numberOfLines={2}>{item.desc}</Text>
      </View>
      <IconSymbol name="chevron.right" size={18} color={colors.muted} />
    </TouchableOpacity>
  );

  const renderStateRow = (item: { state: string; desc: string; url: string }, index: number) => (
    <TouchableOpacity
      key={index}
      className="bg-surface rounded-xl p-3 mb-2 border border-border flex-row items-center"
      onPress={() => Linking.openURL(item.url)}
      activeOpacity={0.7}
    >
      <View className="flex-1">
        <Text className="text-sm font-semibold text-foreground">{item.state}</Text>
        <Text className="text-xs text-muted">{item.desc}</Text>
      </View>
      <IconSymbol name="arrow.up.right" size={16} color={colors.primary} />
    </TouchableOpacity>
  );

  const renderStateFilter = () => (
    <View className="bg-surface rounded-xl border border-border overflow-hidden mb-3">
      <View className="flex-row items-center px-4">
        <IconSymbol name="magnifyingglass" size={16} color={colors.muted} />
        <TextInput
          className="flex-1 py-3 px-3 text-sm text-foreground"
          placeholder="Filter states..."
          placeholderTextColor={colors.muted}
          value={stateFilter}
          onChangeText={(t) => { setStateFilter(t); setShowAllStates(false); }}
          autoCapitalize="words"
        />
        {stateFilter.length > 0 && (
          <TouchableOpacity onPress={() => setStateFilter('')} activeOpacity={0.7}>
            <IconSymbol name="xmark.circle.fill" size={16} color={colors.muted} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const renderShowAll = (total: number) =>
    !showAllStates && total > 10 ? (
      <TouchableOpacity className="py-3 items-center" onPress={() => setShowAllStates(true)} activeOpacity={0.7}>
        <Text className="text-sm font-medium" style={{ color: colors.primary }}>
          {'Show All ' + total + ' States'}
        </Text>
      </TouchableOpacity>
    ) : null;

  // ── Category Content ─────────────────────────────────────────────────
  const renderCategoryContent = () => {
    switch (category) {
      // ════════ INMATES ════════
      case 'inmates':
        return (
          <>
            {/* Quick Federal */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-3 px-1">Federal & Nationwide</Text>
              {renderPortalCard({ name: "Federal BOP Inmate Locator", desc: "Search all federal prison inmates by name", url: "https://www.bop.gov/inmateloc/" }, 0)}
              {renderPortalCard({ name: "VINELink (Nationwide)", desc: "Search inmates across all states — get notifications", url: "https://www.vinelink.com/" }, 1)}
            </View>

            {/* State-by-State */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-1 px-1">Search by State</Text>
              <Text className="text-sm text-muted mb-3 px-1">All 50 state DOC inmate search portals</Text>
              {renderStateFilter()}
              {displayedInmateStates.map((p, i) => renderStateRow(p, i))}
              {renderShowAll(filteredInmateStates.length)}
            </View>

            {/* More Tools */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-3 px-1">More Tools</Text>
              {[
                { title: "Court Records Search", desc: "PACER and state court portals", route: "/court-records" },
                { title: "Find a Lawyer", desc: "Search by zip, county, price & specialty", route: "/lawyer-directory" },
                { title: "Warrant Check", desc: "How to check for outstanding warrants", route: "/warrant-check" },
              ].map((link, i) => (
                <TouchableOpacity
                  key={i}
                  className="bg-surface rounded-xl p-4 mb-3 border border-border flex-row items-center"
                  onPress={() => router.push(link.route as any)}
                  activeOpacity={0.7}
                >
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-foreground">{link.title}</Text>
                    <Text className="text-sm text-muted">{link.desc}</Text>
                  </View>
                  <IconSymbol name="chevron.right" size={18} color={colors.muted} />
                </TouchableOpacity>
              ))}
            </View>

            {/* Local Facilities */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-3 px-1">Local Facilities</Text>
              {facilities.slice(0, 3).map((facility) => (
                <TouchableOpacity
                  key={facility.id}
                  className="bg-surface rounded-xl p-4 mb-3 border border-border"
                  onPress={() => router.push(`/facility/${facility.id}` as any)}
                  activeOpacity={0.7}
                >
                  <View className="flex-row items-start justify-between">
                    <View className="flex-1">
                      <View className="flex-row items-center mb-1">
                        <View className="px-2 py-0.5 rounded-full mr-2" style={{ backgroundColor: colors.muted + '30' }}>
                          <Text className="text-xs text-muted uppercase">{facility.type}</Text>
                        </View>
                      </View>
                      <Text className="text-base font-semibold text-foreground mb-1">{facility.name}</Text>
                      <Text className="text-sm text-muted">{facility.city}, {facility.state}</Text>
                    </View>
                    <IconSymbol name="chevron.right" size={18} color={colors.muted} />
                  </View>
                </TouchableOpacity>
              ))}
              <TouchableOpacity className="py-3 items-center" onPress={() => router.push("/facilities" as any)} activeOpacity={0.7}>
                <Text className="text-sm font-medium" style={{ color: colors.primary }}>{'View All Facilities'}</Text>
              </TouchableOpacity>
            </View>
          </>
        );

      // ════════ LAWS / STATUTES ════════
      case 'laws':
        return (
          <>
            {/* Federal Law Portals */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-1 px-1">Federal Laws & Statutes</Text>
              <Text className="text-sm text-muted mb-3 px-1">Search the U.S. Code, CFR, and federal regulations</Text>
              {FEDERAL_LAW_PORTALS.map((p, i) => renderPortalCard(p, i))}
            </View>

            {/* State Statutes */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-1 px-1">State Laws & Statutes</Text>
              <Text className="text-sm text-muted mb-3 px-1">Official state legislature codes for all 50 states</Text>
              {renderStateFilter()}
              {displayedStatuteStates.map((s, i) => (
                <TouchableOpacity
                  key={i}
                  className="bg-surface rounded-xl p-3 mb-2 border border-border flex-row items-center"
                  onPress={() => Linking.openURL(s.url)}
                  activeOpacity={0.7}
                >
                  <View className="w-8 h-8 rounded-full items-center justify-center mr-3" style={{ backgroundColor: colors.primary + '15' }}>
                    <Text className="text-xs font-bold" style={{ color: colors.primary }}>{s.abbr}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-semibold text-foreground">{s.state}</Text>
                    <Text className="text-xs text-muted">{s.desc}</Text>
                  </View>
                  <IconSymbol name="arrow.up.right" size={16} color={colors.primary} />
                </TouchableOpacity>
              ))}
              {renderShowAll(filteredStatuteStates.length)}
            </View>

            {/* How to Search Laws */}
            <View className="px-4 py-3">
              <View className="bg-primary/10 rounded-xl p-4 border border-primary/20">
                <Text className="text-foreground font-bold text-base mb-2">How to Search Laws Effectively</Text>
                {SEARCH_TIPS.laws.map((tip, i) => (
                  <View key={i} className="flex-row mb-2">
                    <Text className="text-sm mr-2" style={{ color: colors.primary }}>{'•'}</Text>
                    <Text className="text-sm text-muted flex-1 leading-relaxed">{tip}</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        );

      // ════════ COURT CASES ════════
      case 'cases':
        return (
          <>
            {/* Federal Case Portals */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-1 px-1">Federal Court Cases</Text>
              <Text className="text-sm text-muted mb-3 px-1">Search federal court opinions, dockets, and filings</Text>
              {FEDERAL_CASE_PORTALS.map((p, i) => renderPortalCard(p, i))}
            </View>

            {/* State Court Systems */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-1 px-1">State Court Records</Text>
              <Text className="text-sm text-muted mb-3 px-1">Court case search portals for all 50 states</Text>
              {renderStateFilter()}
              {displayedCourtStates.map((s, i) => (
                <TouchableOpacity
                  key={i}
                  className="bg-surface rounded-xl p-3 mb-2 border border-border flex-row items-center"
                  onPress={() => Linking.openURL(s.url)}
                  activeOpacity={0.7}
                >
                  <View className="w-8 h-8 rounded-full items-center justify-center mr-3" style={{ backgroundColor: colors.primary + '15' }}>
                    <Text className="text-xs font-bold" style={{ color: colors.primary }}>{s.abbr}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-semibold text-foreground">{s.state}</Text>
                    <Text className="text-xs text-muted">{s.desc}</Text>
                  </View>
                  <IconSymbol name="arrow.up.right" size={16} color={colors.primary} />
                </TouchableOpacity>
              ))}
              {renderShowAll(filteredCourtStates.length)}
            </View>

            {/* Case Search Tips */}
            <View className="px-4 py-3">
              <View className="bg-primary/10 rounded-xl p-4 border border-primary/20">
                <Text className="text-foreground font-bold text-base mb-2">Court Case Search Tips</Text>
                {SEARCH_TIPS.cases.map((tip, i) => (
                  <View key={i} className="flex-row mb-2">
                    <Text className="text-sm mr-2" style={{ color: colors.primary }}>{'•'}</Text>
                    <Text className="text-sm text-muted flex-1 leading-relaxed">{tip}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Quick Link to Court Records Page */}
            <View className="px-4 py-3">
              <TouchableOpacity
                className="bg-surface rounded-xl p-4 border border-border flex-row items-center"
                onPress={() => router.push("/court-records" as any)}
                activeOpacity={0.7}
              >
                <View className="w-10 h-10 rounded-full items-center justify-center mr-3" style={{ backgroundColor: colors.primary + '20' }}>
                  <IconSymbol name="doc.text" size={20} color={colors.primary} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">Detailed Court Records Guide</Text>
                  <Text className="text-sm text-muted">In-depth guide to accessing court records</Text>
                </View>
                <IconSymbol name="chevron.right" size={18} color={colors.muted} />
              </TouchableOpacity>
            </View>
          </>
        );

      // ════════ DOCUMENTS ════════
      case 'documents':
        return (
          <>
            {/* Document Types */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-1 px-1">Types of Court Documents</Text>
              <Text className="text-sm text-muted mb-3 px-1">Understand what each document type means for your case</Text>
              {DOCUMENT_TYPES.map((doc, i) => (
                <View key={i} className="bg-surface rounded-xl p-4 mb-3 border border-border">
                  <View className="flex-row items-center mb-2">
                    <View className="w-8 h-8 rounded-full items-center justify-center mr-3" style={{ backgroundColor: colors.primary + '15' }}>
                      <IconSymbol name={doc.icon as any} size={16} color={colors.primary} />
                    </View>
                    <Text className="text-base font-semibold text-foreground">{doc.type}</Text>
                  </View>
                  <Text className="text-sm text-muted leading-relaxed ml-11">{doc.desc}</Text>
                </View>
              ))}
            </View>

            {/* Where to Find Documents */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-3 px-1">Where to Find Court Documents</Text>
              {FEDERAL_DOCUMENT_PORTALS.map((p, i) => renderPortalCard(p, i))}
            </View>

            {/* State Courts for Docs */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-1 px-1">State Court Document Portals</Text>
              <Text className="text-sm text-muted mb-3 px-1">Many state courts provide documents online</Text>
              {renderStateFilter()}
              {displayedCourtStates.map((s, i) => renderStateRow({ state: s.state, desc: s.desc, url: s.url }, i))}
              {renderShowAll(filteredCourtStates.length)}
            </View>

            {/* Document Tips */}
            <View className="px-4 py-3">
              <View className="bg-warning/10 rounded-xl p-4 border border-warning/30">
                <Text className="text-foreground font-bold text-base mb-2">Accessing Court Documents</Text>
                {SEARCH_TIPS.documents.map((tip, i) => (
                  <View key={i} className="flex-row mb-2">
                    <Text className="text-sm mr-2" style={{ color: colors.warning }}>{'•'}</Text>
                    <Text className="text-sm text-muted flex-1 leading-relaxed">{tip}</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        );

      // ════════ LEGAL STATUS ════════
      case 'status':
        return (
          <>
            {/* Status Check Resources */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-1 px-1">Check Legal Status</Text>
              <Text className="text-sm text-muted mb-3 px-1">Track case status, check warrants, and monitor changes</Text>
              {LEGAL_STATUS_RESOURCES.map((r, i) => renderPortalCard(r, i))}
            </View>

            {/* State Court Case Status */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-1 px-1">State Court Case Status</Text>
              <Text className="text-sm text-muted mb-3 px-1">Check your case status through your state court portal</Text>
              {renderStateFilter()}
              {displayedCourtStates.map((s, i) => renderStateRow({ state: s.state, desc: s.desc, url: s.url }, i))}
              {renderShowAll(filteredCourtStates.length)}
            </View>

            {/* Quick Links */}
            <View className="px-4 py-3">
              <Text className="text-lg font-semibold text-foreground mb-3 px-1">Related Resources</Text>
              {[
                { title: "Warrant Check Guide", desc: "How to check for outstanding warrants", route: "/warrant-check" },
                { title: "My Case Tracker", desc: "Track your personal case documents & dates", route: "/my-case" },
                { title: "Probation Guide", desc: "Understanding probation status & requirements", route: "/probation-guide" },
              ].map((link, i) => (
                <TouchableOpacity
                  key={i}
                  className="bg-surface rounded-xl p-4 mb-3 border border-border flex-row items-center"
                  onPress={() => router.push(link.route as any)}
                  activeOpacity={0.7}
                >
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-foreground">{link.title}</Text>
                    <Text className="text-sm text-muted">{link.desc}</Text>
                  </View>
                  <IconSymbol name="chevron.right" size={18} color={colors.muted} />
                </TouchableOpacity>
              ))}
            </View>

            {/* Status Tips */}
            <View className="px-4 py-3">
              <View className="bg-primary/10 rounded-xl p-4 border border-primary/20">
                <Text className="text-foreground font-bold text-base mb-2">Status Check Tips</Text>
                {SEARCH_TIPS.status.map((tip, i) => (
                  <View key={i} className="flex-row mb-2">
                    <Text className="text-sm mr-2" style={{ color: colors.primary }}>{'•'}</Text>
                    <Text className="text-sm text-muted flex-1 leading-relaxed">{tip}</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        );
    }
  };

  return (
    <ScreenContainer>
      <ScrollView 
        ref={scrollRef}
        className="flex-1" 
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-4 bg-surface">
          <Text className="text-2xl font-bold text-foreground mb-1">
            Legal Search Hub
          </Text>
          <Text className="text-sm text-muted leading-relaxed">
            Search inmates, laws, court cases, documents, and legal status across all 50 states and federal systems
          </Text>
        </View>

        {/* Category Tabs - Horizontally Scrollable */}
        <View className="py-3">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                className="mr-2 px-4 py-2.5 rounded-xl flex-row items-center"
                style={{
                  backgroundColor: category === cat.id ? colors.primary : colors.surface,
                  borderWidth: 1,
                  borderColor: category === cat.id ? colors.primary : colors.border,
                }}
                onPress={() => {
                  setCategory(cat.id);
                  setSearchQuery('');
                  setStateFilter('');
                  setShowAllStates(false);
                  scrollRef.current?.scrollTo({ y: 0, animated: true });
                }}
                activeOpacity={0.7}
              >
                <IconSymbol
                  name={cat.icon as any}
                  size={16}
                  color={category === cat.id ? '#FFFFFF' : colors.muted}
                />
                <Text
                  className="text-sm font-semibold ml-2"
                  style={{ color: category === cat.id ? '#FFFFFF' : colors.muted }}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Search Input */}
        <View className="px-4 py-2">
          <View className="bg-surface rounded-xl border border-border overflow-hidden">
            <View className="flex-row items-center px-4">
              <IconSymbol name="magnifyingglass" size={20} color={colors.muted} />
              <TextInput
                className="flex-1 py-4 px-3 text-base text-foreground"
                placeholder={getPlaceholder()}
                placeholderTextColor={colors.muted}
                value={searchQuery}
                onChangeText={setSearchQuery}
                returnKeyType="search"
                autoCapitalize="none"
                autoCorrect={false}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')} activeOpacity={0.7}>
                  <IconSymbol name="xmark.circle.fill" size={20} color={colors.muted} />
                </TouchableOpacity>
              )}
            </View>
          </View>
          
          {/* Info Banner */}
          <View className="mt-3 bg-surface rounded-xl p-3 border border-border flex-row items-start">
            <IconSymbol name="info.circle" size={16} color={colors.primary} style={{ marginTop: 2 }} />
            <Text className="flex-1 text-xs text-muted ml-2 leading-relaxed">
              {category === 'inmates' && "Enter a name, docket number, or case number, then use the official portals below to search."}
              {category === 'laws' && "Enter a statute number (e.g., 18 USC 922) or keyword (e.g., assault, DUI), then browse federal or state law databases below."}
              {category === 'cases' && "Enter a case number (e.g., 2:24-cr-00123) or party name, then use PACER or state court systems below."}
              {category === 'documents' && "Learn about court document types below and access official portals to find motions, briefs, orders, and filings."}
              {category === 'status' && "Check your case status, warrant status, or offender status through the official portals below."}
            </Text>
          </View>
        </View>

        {/* Category-Specific Content */}
        {renderCategoryContent()}

        {/* Disclaimer */}
        <View className="px-4 py-4 mb-4">
          <View className="bg-surface rounded-xl p-4 border border-border">
            <View className="flex-row items-start">
              <IconSymbol name="info.circle" size={18} color={colors.muted} style={{ marginTop: 2 }} />
              <Text className="flex-1 text-xs text-muted ml-2 leading-relaxed">
                All links go to official government and legal research portals. Information is for educational purposes only and does not constitute legal advice. 
                Contact an attorney for advice specific to your situation.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
