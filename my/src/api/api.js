import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

// ===================== PAGES =====================

// Get page by slug
export const getPageBySlug = (slug) => API.get(`/pages/${slug}`);

// Get all pages
export const getAllPages = () => API.get("/pages/all");

// ===================== SECTIONS =====================

// Get all sections of a page (BY PAGE ID)
export const getSectionsByPage = (pageId) =>
  API.get(`/sections/page/${pageId}`);
