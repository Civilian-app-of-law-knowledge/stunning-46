import { useState, useCallback } from "react";
import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
  ActivityIndicator,
} from "react-native";
import { useFocusEffect } from "expo-router";
import * as DocumentPicker from "expo-document-picker";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Footer } from "@/components/footer";
import { useColors } from "@/hooks/use-colors";
import { DocumentStore } from "@/src/store/document-store";
import { LegalDocument, DocumentType } from "@/src/models";

const DOC_TYPE_LABELS: Record<DocumentType, string> = {
  affidavit: "Affidavit",
  docket: "Docket Sheet",
  disposition: "Disposition",
  court_order: "Court Order",
  bail_papers: "Bail Papers",
  police_report: "Police Report",
  evidence: "Evidence",
  correspondence: "Legal Correspondence",
  identification: "Identification",
  other: "Other",
};

const DOC_TYPE_OPTIONS: DocumentType[] = [
  "affidavit",
  "docket",
  "disposition",
  "court_order",
  "bail_papers",
  "police_report",
  "evidence",
  "correspondence",
  "identification",
  "other",
];

const DOC_TYPE_ICONS: Record<DocumentType, string> = {
  affidavit: "doc.text.fill",
  docket: "list.bullet.clipboard",
  disposition: "checkmark.circle",
  court_order: "building.columns",
  bail_papers: "banknote",
  police_report: "shield.fill",
  evidence: "magnifyingglass",
  correspondence: "envelope.fill",
  identification: "person.text.rectangle",
  other: "doc",
};

function formatBytes(bytes: number) {
  if (bytes === 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function LegalWalletScreen() {
  const colors = useColors();
  const [documents, setDocuments] = useState<LegalDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addingDoc, setAddingDoc] = useState(false);

  // Add-document form state
  const [selectedType, setSelectedType] = useState<DocumentType>("other");
  const [docName, setDocName] = useState("");
  const [docNotes, setDocNotes] = useState("");
  const [pickedFile, setPickedFile] = useState<{
    name: string;
    uri: string;
    mimeType: string;
    size: number;
  } | null>(null);

  const loadDocuments = async () => {
    setLoading(true);
    const docs = await DocumentStore.getAll();
    setDocuments(docs);
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadDocuments();
    }, []),
  );

  const handlePickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: true,
      });
      if (!result.canceled && result.assets.length > 0) {
        const asset = result.assets[0];
        setPickedFile({
          name: asset.name,
          uri: asset.uri,
          mimeType: asset.mimeType ?? "application/octet-stream",
          size: asset.size ?? 0,
        });
        if (!docName) setDocName(asset.name);
      }
    } catch {
      Alert.alert("Error", "Failed to pick document. Please try again.");
    }
  };

  const handleAddDocument = async () => {
    if (!pickedFile) {
      Alert.alert("No File", "Please select a file first.");
      return;
    }
    setAddingDoc(true);
    try {
      await DocumentStore.add({
        name: docName || pickedFile.name,
        type: selectedType,
        uri: pickedFile.uri,
        mimeType: pickedFile.mimeType,
        fileSize: pickedFile.size,
        notes: docNotes,
        isPinned: false,
      });
      await loadDocuments();
      resetForm();
      setShowAddModal(false);
    } catch {
      Alert.alert("Error", "Failed to save document.");
    } finally {
      setAddingDoc(false);
    }
  };

  const resetForm = () => {
    setSelectedType("other");
    setDocName("");
    setDocNotes("");
    setPickedFile(null);
  };

  const handleTogglePin = async (id: string) => {
    await DocumentStore.togglePin(id);
    await loadDocuments();
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert("Delete Document", `Remove "${name}" from your wallet?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await DocumentStore.remove(id);
          await loadDocuments();
        },
      },
    ]);
  };

  const pinnedDocs = documents.filter((d) => d.isPinned);
  const unpinnedDocs = documents.filter((d) => !d.isPinned);

  return (
    <ScreenContainer>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-4 pb-6 bg-surface">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-2xl font-bold text-foreground">Legal Wallet</Text>
              <Text className="text-sm text-muted mt-1">
                Store and organize your legal documents
              </Text>
            </View>
            <TouchableOpacity
              className="w-12 h-12 rounded-full items-center justify-center"
              style={{ backgroundColor: colors.primary }}
              onPress={() => setShowAddModal(true)}
              activeOpacity={0.8}
            >
              <IconSymbol name="plus" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Disclaimer */}
        <View className="px-4 py-3">
          <View className="bg-warning/5 rounded-xl p-3 border border-warning/20 flex-row items-start">
            <IconSymbol name="exclamationmark.triangle" size={14} color={colors.warning} />
            <Text className="flex-1 text-xs text-muted ml-2 leading-relaxed">
              Documents are stored locally on your device. Do not store sensitive originals here —
              keep physical copies safe. This app does not transmit your documents anywhere.
            </Text>
          </View>
        </View>

        {loading ? (
          <View className="flex-1 items-center justify-center py-16">
            <ActivityIndicator color={colors.primary} />
          </View>
        ) : documents.length === 0 ? (
          <View className="flex-1 items-center justify-center py-16 px-8">
            <View
              className="w-16 h-16 rounded-full items-center justify-center mb-4"
              style={{ backgroundColor: colors.primary + "20" }}
            >
              <IconSymbol name="doc.text.fill" size={32} color={colors.primary} />
            </View>
            <Text className="text-lg font-semibold text-foreground text-center mb-2">
              No Documents Yet
            </Text>
            <Text className="text-sm text-muted text-center mb-6">
              Upload affidavits, docket sheets, court orders, and other legal documents to keep them
              organized.
            </Text>
            <TouchableOpacity
              className="px-6 py-3 rounded-full"
              style={{ backgroundColor: colors.primary }}
              onPress={() => setShowAddModal(true)}
              activeOpacity={0.8}
            >
              <Text className="text-white font-semibold">Upload First Document</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* Pinned / Affidavit Section */}
            {pinnedDocs.length > 0 && (
              <View className="px-4 py-4">
                <View className="flex-row items-center mb-3 px-1">
                  <IconSymbol name="pin.fill" size={16} color={colors.primary} />
                  <Text className="text-base font-semibold text-foreground ml-2">
                    Pinned (Affidavit)
                  </Text>
                </View>
                {pinnedDocs.map((doc) => (
                  <DocumentCard
                    key={doc.id}
                    doc={doc}
                    colors={colors}
                    onTogglePin={handleTogglePin}
                    onDelete={handleDelete}
                  />
                ))}
              </View>
            )}

            {/* All Documents */}
            <View className="px-4 py-4">
              <Text className="text-base font-semibold text-foreground mb-3 px-1">
                {pinnedDocs.length > 0 ? "Other Documents" : "All Documents"} ({unpinnedDocs.length})
              </Text>
              {unpinnedDocs.map((doc) => (
                <DocumentCard
                  key={doc.id}
                  doc={doc}
                  colors={colors}
                  onTogglePin={handleTogglePin}
                  onDelete={handleDelete}
                />
              ))}
            </View>
          </>
        )}

        <Footer showDisclaimer={true} />
      </ScrollView>

      {/* Add Document Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => {
          resetForm();
          setShowAddModal(false);
        }}
      >
        <View className="flex-1 bg-background">
          {/* Modal Header */}
          <View className="px-5 pt-6 pb-4 bg-surface border-b border-border flex-row items-center justify-between">
            <Text className="text-xl font-bold text-foreground">Add Document</Text>
            <TouchableOpacity
              onPress={() => {
                resetForm();
                setShowAddModal(false);
              }}
              activeOpacity={0.7}
            >
              <IconSymbol name="xmark.circle.fill" size={28} color={colors.muted} />
            </TouchableOpacity>
          </View>

          <ScrollView className="flex-1 px-5 py-4">
            {/* File Picker */}
            <TouchableOpacity
              className="bg-surface rounded-xl p-5 mb-4 border-2 border-dashed items-center justify-center"
              style={{ borderColor: pickedFile ? colors.primary : colors.border }}
              onPress={handlePickFile}
              activeOpacity={0.7}
            >
              {pickedFile ? (
                <>
                  <IconSymbol name="doc.fill" size={32} color={colors.primary} />
                  <Text
                    className="text-base font-medium text-foreground mt-2 text-center"
                    numberOfLines={2}
                  >
                    {pickedFile.name}
                  </Text>
                  <Text className="text-xs text-muted mt-1">{formatBytes(pickedFile.size)}</Text>
                </>
              ) : (
                <>
                  <IconSymbol name="arrow.up.doc.fill" size={32} color={colors.muted} />
                  <Text className="text-base font-medium text-foreground mt-2">
                    Tap to select a file
                  </Text>
                  <Text className="text-xs text-muted mt-1">PDF, image, or any document</Text>
                </>
              )}
            </TouchableOpacity>

            {/* Document Name */}
            <Text className="text-sm font-medium text-foreground mb-1">Document Name</Text>
            <View className="bg-surface rounded-xl border border-border mb-4">
              <TextInput
                className="px-4 py-3 text-base text-foreground"
                placeholder="Enter a name for this document"
                placeholderTextColor={colors.muted}
                value={docName}
                onChangeText={setDocName}
              />
            </View>

            {/* Document Type */}
            <Text className="text-sm font-medium text-foreground mb-2">Document Type</Text>
            <View className="flex-row flex-wrap mb-4">
              {DOC_TYPE_OPTIONS.map((type) => (
                <TouchableOpacity
                  key={type}
                  className="mr-2 mb-2 px-3 py-2 rounded-full border"
                  style={{
                    backgroundColor: selectedType === type ? colors.primary : "transparent",
                    borderColor: selectedType === type ? colors.primary : colors.border,
                  }}
                  onPress={() => setSelectedType(type)}
                  activeOpacity={0.7}
                >
                  <Text
                    className="text-xs font-medium"
                    style={{ color: selectedType === type ? "#FFFFFF" : colors.foreground }}
                  >
                    {DOC_TYPE_LABELS[type]}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Notes */}
            <Text className="text-sm font-medium text-foreground mb-1">Notes (optional)</Text>
            <View className="bg-surface rounded-xl border border-border mb-6">
              <TextInput
                className="px-4 py-3 text-base text-foreground"
                placeholder="Add any notes about this document"
                placeholderTextColor={colors.muted}
                value={docNotes}
                onChangeText={setDocNotes}
                multiline
                numberOfLines={3}
                style={{ minHeight: 80, textAlignVertical: "top" }}
              />
            </View>

            {/* Save Button */}
            <TouchableOpacity
              className="rounded-xl py-4 items-center mb-4"
              style={{
                backgroundColor: pickedFile ? colors.primary : colors.border,
              }}
              onPress={handleAddDocument}
              disabled={!pickedFile || addingDoc}
              activeOpacity={0.8}
            >
              {addingDoc ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-white font-bold text-base">Save Document</Text>
              )}
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

// ─── Document Card Component ─────────────────────────────────────────────────

interface DocumentCardProps {
  doc: LegalDocument;
  colors: ReturnType<typeof useColors>;
  onTogglePin: (id: string) => void;
  onDelete: (id: string, name: string) => void;
}

function DocumentCard({ doc, colors, onTogglePin, onDelete }: DocumentCardProps) {
  const iconName = (DOC_TYPE_ICONS[doc.type] ?? "doc") as any;

  return (
    <View className="bg-surface rounded-xl p-4 mb-3 border border-border">
      <View className="flex-row items-start">
        <View
          className="w-10 h-10 rounded-full items-center justify-center mr-3 mt-0.5"
          style={{ backgroundColor: colors.primary + "20" }}
        >
          <IconSymbol name={iconName} size={20} color={colors.primary} />
        </View>
        <View className="flex-1">
          <Text className="text-base font-semibold text-foreground" numberOfLines={1}>
            {doc.name}
          </Text>
          <Text className="text-xs text-muted mt-0.5">
            {DOC_TYPE_LABELS[doc.type]} • {formatDate(doc.dateAdded)} • {formatBytes(doc.fileSize)}
          </Text>
          {doc.notes ? (
            <Text className="text-sm text-muted mt-1" numberOfLines={2}>
              {doc.notes}
            </Text>
          ) : null}
        </View>
        <View className="flex-row items-center ml-2">
          <TouchableOpacity
            className="p-2"
            onPress={() => onTogglePin(doc.id)}
            activeOpacity={0.7}
          >
            <IconSymbol
              name={doc.isPinned ? "pin.fill" : "pin"}
              size={18}
              color={doc.isPinned ? colors.primary : colors.muted}
            />
          </TouchableOpacity>
          <TouchableOpacity
            className="p-2"
            onPress={() => onDelete(doc.id, doc.name)}
            activeOpacity={0.7}
          >
            <IconSymbol name="trash" size={18} color={colors.error} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
