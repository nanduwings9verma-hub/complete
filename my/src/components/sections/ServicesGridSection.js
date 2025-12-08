import React from "react";

const ServicesGridSection = ({ data }) => {
  return (
    <section className="services-grid-section" style={{ padding: "50px 0", background: "#f9f9f9" }}>
      <div className="container">
        <h2 className="mb-4">{data.title}</h2>
        <div className="row">
          {data.services.map((service, idx) => (
            <div key={idx} className="col-md-4 mb-3">
              <div className="service-card" style={{ padding: "20px", background: "#fff", borderRadius: "8px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
                <h4>{service.name}</h4>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGridSection;
