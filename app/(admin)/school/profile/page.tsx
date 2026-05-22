import ProfileHeader from "@/components/admin/school/profile/ProfileHeader";
import BasicInfoForm from "@/components/admin/school/profile/BasicInfoForm";
import LocationContactForm from "@/components/admin/school/profile/LocationContactForm";
import KeyPersonnelForm from "@/components/admin/school/profile/KeyPersonnelForm";
import DescriptionHighlightsForm from "@/components/admin/school/profile/DescriptionHighlightsForm";
import MediaDocumentsForm from "@/components/admin/school/profile/MediaDocumentsForm";
import ProfilePreviewCard from "@/components/admin/school/profile/ProfilePreviewCard";
import ProfileActions from "@/components/admin/school/profile/ProfileActions";

export default function SchoolProfilePage() {
  return (
    <>
      <ProfileHeader />

      <div className="grid grid-cols-12 gap-gutter items-start">
        {/* Left Column: Forms */}
        <div className="col-span-12 lg:col-span-8 space-y-gutter">
          <BasicInfoForm />
          <LocationContactForm />
          <KeyPersonnelForm />
          <DescriptionHighlightsForm />
          <MediaDocumentsForm />
        </div>

        {/* Right Column: Preview & Actions */}
        <div className="col-span-12 lg:col-span-4 sticky top-24 space-y-gutter">
          <ProfilePreviewCard />
          <ProfileActions />
        </div>
      </div>
    </>
  );
}
