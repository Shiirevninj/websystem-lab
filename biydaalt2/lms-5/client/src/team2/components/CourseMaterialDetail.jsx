import React, { useState } from "react";
import {
  ChevronLeft,
  Download,
  ExternalLink,
  FileText,
  Copy,
  Printer,
} from "lucide-react";
import "../styles/CourseMaterialDetail.css";

const CourseMaterialDetail = ({ material, course, onBack }) => {
  const [zoom, setZoom] = useState(100);
  const [currentPage, setCurrentPage] = useState(10);
  const totalPages = 24;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Холбоосыг хуулсан!");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    toast.success("Файл татаж байна...");
  };

  const handleOpenNewTab = () => {
    window.open(window.location.href, "_blank");
  };

  return (
    <div className="course-material-detail">
      {/* Top Header with Course Info */}
      <div className="material-top-header">
        <div className="header-left">
          <button className="back-to-course-btn" onClick={onBack}>
            <ChevronLeft size={13} />
            <span>Хичээл рүү буцах</span>
          </button>
          <span className="course-subtitle">
            {course?.title || "Дижитал ба логик системийн загвар"}
          </span>
        </div>
        <div className="header-actions">
          <button className="header-action-btn">
            <FileText size={16} />
            <span>Мэдээлэл</span>
          </button>
          <button className="header-action-btn" onClick={handleCopyLink}>
            <Copy size={15} />
            <span>Хуваалцах</span>
          </button>
          <button className="header-action-btn" onClick={handleDownload}>
            <Download size={15} />
            <span>Татах</span>
          </button>
          <button className="header-action-btn" onClick={handleOpenNewTab}>
            <ExternalLink size={15} />
            <span>Шинэ табд нээх</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="material-content-wrapper">
        {/* Left Side - Material Viewer */}
        <div className="material-viewer-section">
          {/* Toolbar */}
          <div className="viewer-toolbar">
            <div className="toolbar-left">
              <button className="toolbar-btn">
                <svg width="42" height="35" viewBox="0 0 42 35" fill="none">
                  <rect width="42" height="35" rx="9.75" fill="#F9FAFC" />
                  <rect
                    x="0.5"
                    y="0.5"
                    width="41"
                    height="34"
                    rx="9.25"
                    stroke="#E8ECF2"
                  />
                </svg>
              </button>
              <span className="zoom-label">Томруулах: {zoom}%</span>
              <button className="toolbar-btn">
                <svg width="42" height="35" viewBox="0 0 42 35" fill="none">
                  <rect width="42" height="35" rx="9.5" fill="#F1F2F5" />
                </svg>
              </button>
            </div>

            <div className="toolbar-center">
              <button
                className="page-nav-btn"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={15} />
              </button>
              <div className="page-indicator">
                <span>
                  {currentPage}/{totalPages}
                </span>
              </div>
              <button
                className="page-nav-btn"
                onClick={() =>
                  setCurrentPage(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage === totalPages}
              >
                <svg width="42" height="35" viewBox="0 0 42 35" fill="none">
                  <rect width="42" height="35" rx="9.5" fill="#F1F2F5" />
                  <path
                    d="M18 12L24 17.5L18 23"
                    stroke="#58616F"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="toolbar-right">
              <button className="toolbar-btn" onClick={handlePrint}>
                <Printer size={16} />
              </button>
              <button className="toolbar-btn" onClick={handleDownload}>
                <Download size={16} />
              </button>
              <button className="toolbar-btn" onClick={handleOpenNewTab}>
                <ExternalLink size={16} />
              </button>
            </div>
          </div>

          {/* Viewer Area */}
          <div className="material-viewer-area">
            <div className="pdf-viewer-placeholder">
              <div className="pdf-icon-large">
                <FileText size={64} color="#555e6c" />
              </div>
              <p className="viewer-title">PDF Харагч</p>
              <p className="page-info">
                {currentPage}-р хуудас / Нийт {totalPages}
              </p>
              <div className="zoom-controls">
                <button onClick={() => setZoom(Math.max(50, zoom - 10))}>
                  -
                </button>
                <span>{zoom}%</span>
                <button onClick={() => setZoom(Math.min(200, zoom + 10))}>
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - File Details */}
        <div className="material-sidebar">
          {/* File Details Card */}
          <div className="details-card">
            <div className="card-header">
              <FileText size={17} color="#58616f" />
              <h3>Файлын мэдээлэл</h3>
            </div>
            <div className="details-content">
              <div className="detail-row">
                <span className="detail-icon">#</span>
                <div className="detail-info">
                  <span className="detail-label">Хэмжээ:</span>
                  <span className="detail-value">
                    {material?.size || "2.5MB"}
                  </span>
                </div>
              </div>
              <div className="detail-row">
                <span className="detail-icon">📅</span>
                <div className="detail-info">
                  <span className="detail-value-only">
                    Оруулсан: {material?.date || "2025 оны 1-р сарын 10"}
                  </span>
                </div>
              </div>
              <div className="detail-row">
                <span className="detail-icon">👤</span>
                <div className="detail-info">
                  <span className="detail-label">Хичээл:</span>
                  <span className="detail-value bold">
                    {course?.title || "Вэб систем ба технологи"}
                  </span>
                </div>
              </div>
              <div className="detail-row">
                <span className="detail-icon">📄</span>
                <div className="detail-info">
                  <span className="detail-label">Файлын нэр:</span>
                  <span className="detail-value">
                    {material?.title || "Хичээлийн материал.pdf"}
                  </span>
                </div>
              </div>
            </div>
            <div className="description-section">
              <h4>Тайлбар</h4>
              <p>
                {course?.title || "Вэб систем ба технологи"} хичээлийн материал
              </p>
            </div>
          </div>

          {/* Actions Card */}
          <div className="actions-card">
            <h3>Үйлдлүүд</h3>
            <div className="action-buttons">
              <button className="action-btn" onClick={handleDownload}>
                <Download size={15} />
                <span>Файл татах</span>
              </button>
              <button className="action-btn" onClick={handleCopyLink}>
                <Copy size={15} />
                <span>Холбоос хуулах</span>
              </button>
              <button className="action-btn" onClick={handlePrint}>
                <Printer size={15} />
                <span>Хэвлэх</span>
              </button>
              <button className="action-btn" onClick={handleOpenNewTab}>
                <ExternalLink size={15} />
                <span>Шинэ табд нээх</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseMaterialDetail;
