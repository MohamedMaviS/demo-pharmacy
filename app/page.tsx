import HeroBannerSlider from '@/components/HeroBannerSlider';
import CategoryTiles from '@/components/CategoryTiles';
import ExclusiveOffers from '@/components/ExclusiveOffers';
import BrandStrip from '@/components/BrandStrip';
import BrandTabs from '@/components/BrandTabs';
import CollectionRow from '@/components/CollectionRow';
import SunscreenTabs from '@/components/SunscreenTabs';
import HairEssentials from '@/components/HairEssentials';
import MeetTheTeam from '@/components/MeetTheTeam';
import MomAndBaby from '@/components/MomAndBaby';
import PrescriptionCTA from '@/components/PrescriptionCTA';
import { getProductsByCollection } from '@/lib/data';

/**
 * Section order mirrors the live nourpharmacies.com homepage one-for-one — see
 * DESIGN_BRIEF.md §2 for the mapping back to each Shopify section.
 */
export default function HomePage() {
  return (
    <>
      <HeroBannerSlider />
      <CategoryTiles />
      <ExclusiveOffers />
      <BrandStrip />
      <BrandTabs />

      <CollectionRow products={getProductsByCollection('trending')} />

      <CollectionRow
        title="المرطبات"
        href="/collections/moisturizers"
        products={getProductsByCollection('moisturizers')}
      />

      <SunscreenTabs />

      <CollectionRow
        title="الحماية من الشمس"
        href="/collections/sun-care"
        products={getProductsByCollection('sun-care')}
      />

      <HairEssentials />

      <CollectionRow
        title="فيتامينات الشعر"
        href="/collections/hair-vitamins"
        products={getProductsByCollection('hair-vitamins')}
      />

      <CollectionRow
        title="علاجات الشعر"
        href="/collections/hair-treatment"
        products={getProductsByCollection('hair-treatment')}
      />

      <MeetTheTeam />
      <MomAndBaby />
      <PrescriptionCTA />
    </>
  );
}
