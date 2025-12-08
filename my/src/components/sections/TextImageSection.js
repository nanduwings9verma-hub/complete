import React from "react";

const TextImageSection = ({ heading, title, content, blog, image, backgroundImage }) => {
  return (
    <section
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "50px 20px",
        margin: "20px 0",
      }}
    >
      {heading && <h2>{heading}</h2>}
      {title && <h3>{title}</h3>}
      {content && <p>{content}</p>}
      {blog && <p>{blog}</p>}
      {image && (
        <img
          src={image}
          alt={title || "section image"}
          style={{ maxWidth: "100%", marginTop: "20px" }}
        />
      )}
    </section>
  );
};

export default TextImageSection;
