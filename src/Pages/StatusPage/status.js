import React, { useEffect, useState } from "react";
import "./status.css";
import Modal from "../../CommonComponents/Modal/modal";
import { Link } from "react-router-dom";
import axios from "axios";
import noDataImg from "../../assets/noDataImg.jpeg";

const Status = () => {
  const [activebar, setactivebar] = useState("Pending");
  const [data, setdata] = useState([]);
  const [clickUpdate, setclickUpdate] = useState(false);
  const [clickPatient, setclickPatient] = useState(null);

  useEffect(() => {
    fetchPatient();
  }, [activebar]);

  const fetchPatient = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/patient/getstatus/${activebar}`
      );
      setdata(res.data.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const updateClick = (item) => {
    setclickUpdate(true);
    setclickPatient(item);
  };

  const deletePatient = async (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      try {
        await axios.delete(`http://localhost:8000/patient/${id}`);

        // Remove the deleted patient from state
        setdata((prevData) => prevData.filter((item) => item._id !== id));
      } catch (err) {
        console.error("Delete error:", err);

        if (err.response?.status === 404) {
          // Patient already deleted, remove from UI anyway
          setdata((prevData) => prevData.filter((item) => item._id !== id));
          alert("Patient was deleted from the system.");
        } else {
          alert("Failed to delete patient. Please try again.");
        }
      }
    }
  };

  return (
    <div>
      <div className="statusPage">
        <div className="statusPageWorkDiv">
          <div className="statusBar">
            <div
              className={`statusTitle ${
                activebar === "Pending" ? "activeBarStatus" : null
              }`}
              onClick={() => setactivebar("Pending")}
            >
              Pending
            </div>
            <div
              className={`statusTitle ${
                activebar === "Completed" ? "activeBarStatus" : null
              }`}
              onClick={() => setactivebar("Completed")}
            >
              Completed
            </div>
          </div>
          <div className="statusList">
            {data &&
              data.map((item, index) => (
                <div className="statusRowList" key={item._id}>
                  <div className="statusName">{item?.name}</div>
                  <div className="statusDetails">
                    <div className="statusDrName">{item?.examinedBy}</div>
                    <div className="statusDrName">{item?.reportDate}</div>
                  </div>
                  <div className="statusBtns">
                    {activebar === "Pending" && (
                      <>
                        <div
                          className="icons"
                          onClick={() => updateClick(item)}
                        >
                          Update
                        </div>
                        <div
                          className="icons"
                          onClick={() => deletePatient(item._id)}
                        >
                          Delete
                        </div>
                      </>
                    )}
                    <Link
                      to={
                        activebar === "Completed"
                          ? `/prescription/${item._id}`
                          : `/report/${item._id}`
                      }
                      className="icons"
                    >
                      Result
                    </Link>
                  </div>
                </div>
              ))}
            {data.length === 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                <img width={250} src={noDataImg} alt="No data available" />
              </div>
            )}
          </div>
        </div>
      </div>
      {clickUpdate && (
        <Modal item={clickPatient} setopenCreate={setclickUpdate} />
      )}
    </div>
  );
};

export default Status;
