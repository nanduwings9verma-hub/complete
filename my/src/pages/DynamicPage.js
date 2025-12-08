import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MainLayout from "../components/Layout/MainLayout";
import { getPageBySlug, getSectionsByPage } from "../api/api";
import BannerSection from "../components/sections/BannerSection";
import TextImageSection from "../components/sections/TextImageSection";
import ServicesGridSection from "../components/sections/ServicesGridSection";

// Map section type to component
const sectionComponents = {
  banner: BannerSection,
  textImage: TextImageSection,
  servicesGrid: ServicesGridSection,
};

const DynamicPage = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [sections, setSections] = useState([]);

useEffect(() => {
  const fetchPage = async () => {
    try {
      if (!slug) return;

      const pageRes = await getPageBySlug(slug);

      if (!pageRes.data || !pageRes.data._id) {
        console.error("Page not found or invalid _id");
        return;
      }

      setPage(pageRes.data);

      const secRes = await getSectionsByPage(pageRes.data._id);
      setSections(secRes.data || []);
    } catch (error) {
      console.error("Page Fetch Error:", error);
    }
  };
  fetchPage();
}, [slug]);


  return (
    <MainLayout>
      {page && <h1>{page.title}</h1>}

      {sections.length === 0 && (
        <p style={{ padding: "40px", textAlign: "center" }}>
          No sections available
        </p>
      )}

      {sections.map((section) => {
        // Determine component based on type
        let SectionComponent = sectionComponents[section.type];
        if (!SectionComponent) SectionComponent = TextImageSection;

        return (
          <SectionComponent
            key={section._id}
            heading={section.heading}
            title={section.title}
            content={section.content}
            blog={section.blog}
            image={section.image}
            backgroundImage={section.backgroundImage}
            section={section} // full section in case component needs extra props
          />
        );
      })}
    </MainLayout>
  );
};

export default DynamicPage;
