import React, { useEffect, useState } from "react";
import "./modal.css";
import axios from "axios";

const Modal = ({ setopenCreate, item }) => {
  const [inputs, setInput] = useState({
    name: item ? item.name : "",
    age: item ? item.age : "",
    address: item ? item.address : "",
    mobileNo: item ? item.mobileNo : "",
    examinedBy: item ? item.examinedBy : "",
    examinedDate: item ? item.examinedDate : "",
    test: item ? item.test : "",
    reportDate: item ? item.reportDate : "",
  });
  const [listofTest, setlistofTest] = useState([]);

  useEffect(() => {
    handleSelectOption();
  }, []);

  const handleSelectOption = async () => {
    await axios
      .get("http://localhost:8000/test/get")
      .then((response) => {
        const data = response.data.data;
        setlistofTest(data);
        if (!item) {
          setInput({ ...inputs, test: data[0]._id });
        } else {
          setInput({ ...inputs, test: item?.test });
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleinputs = (event) => {
    setInput({ ...inputs, [event.target.name]: event.target.value });
  };
  console.log(inputs);

  const handleCreateNew = async () => {
    if (!item) {
      await axios
        .post("http://localhost:8000/patient/post", inputs)
        .then((res) => {
          // console.log(res);
          window.location.reload();
        })
        .catch((err) => {
          alert("Please fill every detail!");
          console.log(err);
        });
    } else {
      await axios
        .put(`http://localhost:8000/patient/${item?._id}`, inputs)
        .then((res) => {
          // console.log(res);
          window.location.reload();
        })
        .catch((err) => {
          alert("Something went wrong in createNew!");
          console.log(err);
        });
    }
  };
  return (
    <div>
      <div className="modal">
        <div className="modal-card">
          <div className="modal-titlebox">
            <div className="modal-title">
              {item ? "Update Patient" : "Create New"}
            </div>
            <div
              className="x-btn"
              onClick={() => setopenCreate((prev) => !prev)}
            >
              X
            </div>
          </div>
          <div className="modal-body">
            <div className="inputRowModal">
              <div className="inputBox">
                <div className="input-label">Name</div>
                <input
                  type="text"
                  name="name"
                  value={inputs.name}
                  onChange={(e) => {
                    handleinputs(e);
                  }}
                  className="input-modal"
                  placeholder="Enter a Name"
                />
              </div>
              <div className="inputBox">
                <div className="input-label">Age</div>
                <input
                  className="input-modal"
                  type="number"
                  name="age"
                  value={inputs.age}
                  onChange={(e) => {
                    handleinputs(e);
                  }}
                  placeholder="Enter Your Age"
                />
              </div>
            </div>
            <div className="inputRowModal">
              <div className="inputBox">
                <div className="input-label">Gender</div>

                <input
                  type="text"
                  name="address"
                  value={inputs.address}
                  onChange={(e) => {
                    handleinputs(e);
                  }}
                  className="input-modal"
                  placeholder="Enter Your Address"
                />
              </div>
              <div className="inputBox">
                <div className="input-label">Mobile No</div>
                <input
                  className="input-modal"
                  type="number"
                  name="mobileNo"
                  value={inputs.mobileNo}
                  onChange={(e) => {
                    handleinputs(e);
                  }}
                  placeholder="Enter Your Mobile No"
                />
              </div>
            </div>
            <div className="inputRowModal">
              <div className="inputBox">
                <div className="input-label">Referred By</div>
                <input
                  type="text"
                  name="examinedBy"
                  value={inputs.examinedBy}
                  onChange={(e) => {
                    handleinputs(e);
                  }}
                  className="input-modal"
                  placeholder="Examined by"
                />
              </div>
              <div className="inputBox">
                <div className="input-label">Examined Date</div>
                <input
                  type="date"
                  name="examinedDate"
                  value={inputs.examinedDate}
                  onChange={(e) => {
                    handleinputs(e);
                  }}
                  className="input-modal"
                  placeholder="Examined Date"
                />
              </div>
            </div>

            <div className="inputRowModal">
              <div className="inputBox">
                <div className="input-label">Selected test</div>
                <select
                  className="input-modal"
                  name="test"
                  value={inputs.test}
                  onChange={(e) => {
                    handleinputs(e);
                  }}
                >
                  {listofTest?.map((item, index) => {
                    return <option value={`${item._id}`}>{item.name}</option>;
                  })}
                </select>
              </div>
              <div className="inputBox">
                <div className="input-label">Report Date</div>
                <input
                  type="date"
                  name="reportDate"
                  value={inputs.reportDate}
                  onChange={(e) => {
                    handleinputs(e);
                  }}
                  className="input-modal"
                  placeholder="Enter Report Date"
                />
              </div>
            </div>
            <div className="btnDiv">
              <div className="submit-modal" onClick={handleCreateNew}>
                Submit
              </div>
              <div className="submit-modal">Clear</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
