import React, { useEffect, useState } from "react";
import "./prescription.css";
import lablogo from "../../assets/lablogo.jpg";
import html2pdf from "html2pdf.js";
import { useParams } from "react-router-dom";
import axios from "axios";

const Prescription = () => {
  const { id } = useParams();
  const [patient, setPatientData] = useState(null);

  useEffect(() => {
    handleOnpageLoading();
    //eslint-disable-next-line
  }, []);

  const handleOnpageLoading = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/patient/get/${id}`
      );
      setPatientData(response.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Updated Download Function — full multipage + styled PDF
  const downloadPdf = () => {
    const element = document.getElementById("pdfdownload");

    const opt = {
      margin: [5, 5, 5, 5],
      filename: `${patient?.name || "lab-report"}.pdf`,
      image: { type: "jpeg", quality: 1 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        logging: false,
      },
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait",
      },
      pagebreak: {
        mode: ["css", "legacy"],
        avoid: ["tr", ".test-result-section", ".clinical-significance-section"],
      },
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="prescription">
      <div className="pressdownload" id="pdfdownload">
        {/* Header Section */}
        <div className="header-logos">
          <img src={lablogo} alt="Lab Logo" className="presc-logo" />
          <div className="lab-info">
            <div className="lab-name">
              BABA LAL DYAL CLINICAL LABORATORY & ECG CENTRE
            </div>
            <div className="lab-address">DHADE KATWAL [HAJIPUR]</div>
            <div className="lab-contact">MOB. 9464467987 • 7087591110</div>
          </div>
          <div className="doctor-info">
            <div className="doctor-name">ANIL KUMAR DMLT, DECG</div>
            <div className="doctor-contact">AK6882110@GMAIL.COM</div>
          </div>
        </div>

        {/* Patient Information */}
        <div className="patient-info">
          <div className="patient-details">
            <div className="detail-group">
              <span className="detail-label">Patient Name:</span>
              <span className="detail-value">{patient?.name}</span>
            </div>
            <div className="detail-group">
              <span className="detail-label">Age:</span>
              <span className="detail-value">{patient?.age} Year</span>
            </div>

            <div className="detail-group">
              <span className="detail-label">Gender:</span>
              <span className="detail-value">{patient?.address}</span>
            </div>

            <div className="detail-group">
              <span className="detail-label">Mobile No:</span>
              <span className="detail-value">{patient?.mobileNo}</span>
            </div>
            <div className="detail-group">
              <span className="detail-label">Date:</span>
              <span className="detail-value">{patient?.examinedDate}</span>
            </div>
            <div className="detail-group">
              <span className="detail-label">Referred By:</span>
              <span className="detail-value">Dr. {patient?.examinedBy}</span>
            </div>
            <div className="detail-group">
              <span className="detail-label">Report Date:</span>
              <span className="detail-value">{patient?.reportDate}</span>
            </div>
          </div>
        </div>

        {/* Test Sections */}
        {patient?.testSections && patient.testSections.length > 0
          ? patient.testSections.map((section, sectionIndex) => (
              <div
                key={sectionIndex}
                className="test-result-section"
                style={{ pageBreakInside: "avoid" }}
              >
                <div className="test-section-title">
                  {section.testName || `TEST ${sectionIndex + 1}`}
                </div>

                {section.parameters && section.parameters.length > 0 && (
                  <div className="table-container">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Parameter</th>
                          <th>Result</th>
                          <th>Unit</th>
                          <th>Reference Range</th>
                        </tr>
                      </thead>
                      <tbody>
                        {section.parameters.map((param, paramIndex) => (
                          <tr key={paramIndex}>
                            <td className="parameter-column">{param.name}</td>
                            <td className="result-column">{param.result}</td>
                            <td className="unit-column">{param.unit}</td>
                            <td className="range-column">{param.range}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.description && (
                  <div className="clinical-significance-section">
                    <div className="clinical-title"></div>
                    <div className="clinical-description">
                      {section.description.split("\n").map((line, i) => (
                        <p key={i} className="description-line">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {sectionIndex < patient.testSections.length - 1 && (
                  <div className="section-separator"></div>
                )}
              </div>
            ))
          : patient?.result &&
            patient.result.length > 0 && (
              <div className="test-result-section">
                <div className="test-section-title">TEST RESULTS</div>
                <div className="table-container">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Result</th>
                        <th>Unit</th>
                        <th>Reference Range</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patient.result.map((item, index) => (
                        <tr key={index}>
                          <td className="parameter-column">{item.name}</td>
                          <td className="result-column">{item.result}</td>
                          <td className="unit-column">{item.unit}</td>
                          <td className="range-column">{item.range}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

        {/* Footer */}
        <div className="footer-prescription">
          <div className="examinedby">
            <div className="signature">
              <div className="signature-label">Tested By</div>
              <div className="signature-value">ANIL KUMAR</div>
            </div>
            <div className="signature">
              <div className="signature-label">Report Date</div>
              <div className="signature-value">{patient?.reportDate}</div>
            </div>
          </div>
          <div className="technician-info">
            <div className="technician-name">
              With ERAB Chem 5X Automatic Bio-Chemistry Analyzer, Cell Center,
              Fully Computerized
            </div>
          </div>
        </div>
      </div>

      <button className="pdfdownBtn" onClick={downloadPdf}>
        Download Report
      </button>
    </div>
  );
};

export default Prescription;
