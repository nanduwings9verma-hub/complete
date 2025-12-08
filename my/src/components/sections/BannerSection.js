import React from "react";

const BannerSection = ({ heading, title, content, image, backgroundImage }) => {
  return (
    <section
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "80px 20px",
        color: "#fff",
        textAlign: "center",
      }}
    >
      {heading && <h2>{heading}</h2>}
      {title && <h3>{title}</h3>}
      {content && <p>{content}</p>}
      {image && (
        <img
          src={image}
          alt={title || "banner image"}
          style={{ maxWidth: "100%", marginTop: "20px" }}
        />
      )}
    </section>
  );
};

export default BannerSection;
