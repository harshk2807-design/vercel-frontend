import React, { useEffect, useState, useRef } from "react";
import "./report.css";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Report = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patientDetails, setpatientDetails] = useState(null);
  const [testData, setTestData] = useState(null);
  const [testSections, setTestSections] = useState([
    {
      id: 1,
      testName: "",
      parameters: [{ id: 1, name: "", range: "", unit: "", result: "" }],
      description: "",
    },
  ]);

  useEffect(() => {
    fetchDataOnLoading();
    // eslint-disable-next-line
  }, []);

  const fetchDataOnLoading = async () => {
    try {
      const resp = await axios.get(
        `http://localhost:8000/patient/${id}/testDetails`
      );
      const patientData = resp.data.patient;
      const testDataResp = resp.data.test;

      if (patientData?.testSections && patientData.testSections.length > 0) {
        // Clean stored descriptions into plain text for safety (no HTML tags)
        const cleaned = patientData.testSections.map((sec) => ({
          ...sec,
          description: htmlToPlainText(sec.description || ""),
        }));
        setTestSections(cleaned);
      }
      setpatientDetails(patientData);
      setTestData(testDataResp);
    } catch (err) {
      console.error(err);
    }
  };

  // Helper: strip tags & decode entities -> plain text
  const htmlToPlainText = (html = "") => {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    let text = tmp.textContent || tmp.innerText || "";
    text = text.replace(/\u00A0/g, " "); // NBSP => space
    return text.trim();
  };

  // CRUD operations
  const addTestSection = () => {
    const newSection = {
      id: testSections.length + 1,
      testName: "",
      parameters: [{ id: 1, name: "", range: "", unit: "", result: "" }],
      description: "",
    };
    setTestSections((p) => [...p, newSection]);
  };

  const removeTestSection = (sectionId) => {
    if (testSections.length > 1) {
      setTestSections((p) => p.filter((s) => s.id !== sectionId));
    }
  };

  const updateTestSectionName = (sectionId, value) => {
    setTestSections((p) =>
      p.map((s) => (s.id === sectionId ? { ...s, testName: value } : s))
    );
  };

  // Save plain description to state (called onBlur of editor)
  const updateTestDescription = (sectionId, value) => {
    setTestSections((p) =>
      p.map((s) => (s.id === sectionId ? { ...s, description: value } : s))
    );
  };

  const addParameter = (sectionId) => {
    setTestSections((p) =>
      p.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              parameters: [
                ...s.parameters,
                {
                  id: s.parameters.length + 1,
                  name: "",
                  range: "",
                  unit: "",
                  result: "",
                },
              ],
            }
          : s
      )
    );
  };

  const removeParameter = (sectionId, paramId) => {
    setTestSections((p) =>
      p.map((s) =>
        s.id === sectionId && s.parameters.length > 1
          ? { ...s, parameters: s.parameters.filter((pr) => pr.id !== paramId) }
          : s
      )
    );
  };

  const updateParameter = (sectionId, paramId, field, value) => {
    setTestSections((p) =>
      p.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              parameters: s.parameters.map((pr) =>
                pr.id === paramId ? { ...pr, [field]: value } : pr
              ),
            }
          : s
      )
    );
  };

  // On final submit, save plain-text descriptions (strip tags) to backend
  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8000/patient/${patientDetails?._id}`, {
        ...patientDetails,
        testSections: testSections.map((s) => ({
          ...s,
          description: htmlToPlainText(s.description || ""),
        })),
        status: "Completed",
      });
      navigate(`/prescription/${id}`);
    } catch (err) {
      console.error(err);
      alert("Something went wrong while saving the report!");
    }
  };

  // Apply formatting visually while editing.
  // ExecCommand is still usable for simple bold/italic/underline; we apply onClick.
  const applyFormatting = (cmd) => {
    try {
      document.execCommand(cmd, false, null);
    } catch (err) {
      console.warn("Formatting not supported in this browser", err);
    }
  };

  // Description editor component:
  // - sets editor content once on mount (sections may change)
  // - allows visual formatting via execCommand while typing
  // - onBlur -> save plain text (strip tags) to state
  const DescriptionEditor = ({ section }) => {
    const editorRef = useRef(null);

    // Set initial content when component mounts or when section.id changes.
    useEffect(() => {
      if (editorRef.current) {
        // We intentionally set innerText (plain) so stored HTML tags don't appear.
        // The user can then apply formatting visually which will modify innerHTML,
        // but we will *only* persist plain text (strip tags) on blur/save.
        editorRef.current.innerText = section.description || "";
      }
    }, [section.id]); // only when section changes

    const handleBlur = () => {
      if (!editorRef.current) return;
      // get innerText (plain) and normalize spaces/newlines
      let plain = editorRef.current.innerText || "";
      plain = plain.replace(/\u00A0/g, " ");
      plain = plain.replace(/\r\n/g, "\n");
      updateTestDescription(section.id, plain.trim());
    };

    const handlePaste = (e) => {
      // Paste plain text only (strip formatting)
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData(
        "text/plain"
      );
      // Insert as plain text at caret
      document.execCommand("insertText", false, text);
    };

    return (
      <div className="description-section">
        <div className="description-label">
          Clinical Significance / Comments
        </div>

        <div className="toolbar">
          <button
            type="button"
            onMouseDown={(ev) => ev.preventDefault()}
            onClick={() => applyFormatting("bold")}
            title="Bold"
          >
            B
          </button>

          <button
            type="button"
            onMouseDown={(ev) => ev.preventDefault()}
            onClick={() => applyFormatting("italic")}
            title="Italic"
          >
            I
          </button>

          <button
            type="button"
            onMouseDown={(ev) => ev.preventDefault()}
            onClick={() => applyFormatting("underline")}
            title="Underline"
          >
            U
          </button>
        </div>

        <div
          ref={editorRef}
          className="description-editor"
          contentEditable
          suppressContentEditableWarning
          onBlur={handleBlur}
          onPaste={handlePaste}
          spellCheck={true}
          role="textbox"
          aria-multiline="true"
        />
      </div>
    );
  };

  return (
    <div className="report-page">
      <div className="reportDiv">
        <div className="report-infos">
          <div className="report-info">Name: {patientDetails?.name}</div>
          <div className="report-info">
            Referred By: {patientDetails?.examinedBy}
          </div>
        </div>

        <div className="report-inputBlock">
          <div className="report-tests">
            <div className="nameofTest">{testData?.name}</div>
          </div>

          {testSections.map((section, sectionIndex) => (
            <div key={section.id} className="test-section">
              <div className="section-header">
                <input
                  type="text"
                  value={section.testName}
                  onChange={(e) =>
                    updateTestSectionName(section.id, e.target.value)
                  }
                  className="section-name-input"
                  placeholder="Enter test name (e.g., AMYLASE, SPUTUM FOR AFB, etc.)"
                />

                {testSections.length > 1 && (
                  <button
                    className="remove-section-btn"
                    onClick={() => removeTestSection(section.id)}
                  >
                    Remove Section
                  </button>
                )}
              </div>

              <div className="parameters-table">
                <div className="table-header">
                  <div className="param-col">Parameter</div>
                  <div className="param-col">Result</div>
                  <div className="param-col">Unit</div>
                  <div className="param-col">Reference Range</div>
                  <div className="param-col action-col">Action</div>
                </div>

                {section.parameters.map((param) => (
                  <div key={param.id} className="parameter-row">
                    <input
                      type="text"
                      value={param.name}
                      onChange={(e) =>
                        updateParameter(
                          section.id,
                          param.id,
                          "name",
                          e.target.value
                        )
                      }
                      className="param-input"
                      placeholder="Parameter name"
                    />
                    <input
                      type="text"
                      value={param.result}
                      onChange={(e) =>
                        updateParameter(
                          section.id,
                          param.id,
                          "result",
                          e.target.value
                        )
                      }
                      className="param-input"
                      placeholder="Result"
                    />
                    <input
                      type="text"
                      value={param.unit}
                      onChange={(e) =>
                        updateParameter(
                          section.id,
                          param.id,
                          "unit",
                          e.target.value
                        )
                      }
                      className="param-input"
                      placeholder="Unit"
                    />
                    <input
                      type="text"
                      value={param.range}
                      onChange={(e) =>
                        updateParameter(
                          section.id,
                          param.id,
                          "range",
                          e.target.value
                        )
                      }
                      className="param-input"
                      placeholder="Reference Range"
                    />
                    <div className="action-buttons">
                      {section.parameters.length > 1 && (
                        <button
                          className="remove-param-btn"
                          onClick={() => removeParameter(section.id, param.id)}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                <button
                  className="add-param-btn"
                  onClick={() => addParameter(section.id)}
                >
                  + Add Parameter
                </button>
              </div>

              <DescriptionEditor section={section} />

              {sectionIndex < testSections.length - 1 && (
                <div className="section-separator" />
              )}
            </div>
          ))}

          <div className="action-buttons-container">
            <button className="add-section-btn" onClick={addTestSection}>
              + Add New Test Section
            </button>

            <div className="submit-buttons">
              <button
                className="generate-report-btn"
                onClick={handleFinalSubmit}
              >
                Generate Final Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
