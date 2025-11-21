import React, { useEffect, useRef, useState } from "react";
import "./navbar.css";
import lablogo from "../../assets/lablogo.jpg";
import Modal from "../Modal/modal";
import { Link } from "react-router-dom";
import axios from "axios";
const Navbar = () => {
  const [openCreate, setopenCreate] = useState(false);
  const [clickAddTest, setclickAddTest] = useState(false);
  const [input, setInput] = useState({
    name: "",
    description: "",
    price: "",
    imgLink: "",
    fasting: "",
    normalRange: "",
    abnormalRange: "",
  });

  const handleinputs = (event) => {
    setInput({ ...input, [event.target.name]: event.target.value });
  };

  const onClickCreate = async () => {
    await axios
      .post("http://localhost:8000/test/post", input)
      .then((res) => {
        window.location.reload();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    const checkIfclickOutside = (e) => {
      if (clickAddTest && ref.current && !ref.current.contains(e.target)) {
        setclickAddTest(false);
      }
    };
    document.addEventListener("mousedown", checkIfclickOutside);
  }, [clickAddTest]);
  const ref = useRef();
  return (
    <div>
      <div className="navbar">
        <Link to="/" className="leftSideNavbar">
          <img src={lablogo} className="imgLogoNavbar" alt="logo" />
        </Link>
        <div className="rightSideNavbar">
          <div
            className="linkrightSideNavbar"
            onClick={() => {
              setopenCreate((prev) => !prev);
            }}
          >
            Create New
          </div>
          <Link to="/status" className="linkrightSideNavbar">
            Report
          </Link>
          <div className="linkrightSideNavbar">
            <div
              className="navlinkAddtest"
              onClick={() => {
                setclickAddTest(true);
              }}
            >
              Add test
            </div>
            {clickAddTest && (
              <div className="addTest-modal" ref={ref}>
                <div className="input-addtest-model">
                  <div className="inputAddtestLabel">Name</div>
                  <input
                    name="name"
                    type="text"
                    value={input.name}
                    onChange={(e) => {
                      handleinputs(e);
                    }}
                  />
                </div>
                <div className="input-addtest-model">
                  <div className="inputAddtestLabel">Description</div>
                  <input
                    type="text"
                    name="description"
                    value={input.description}
                    onChange={(e) => {
                      handleinputs(e);
                    }}
                  />
                </div>
                <div className="input-addtest-model">
                  <div className="inputAddtestLabel">Price</div>
                  <input
                    type="text"
                    name="price"
                    value={input.price}
                    onChange={(e) => {
                      handleinputs(e);
                    }}
                  />
                </div>
                <div className="input-addtest-model">
                  <div className="inputAddtestLabel">Image Link</div>
                  <input
                    type="text"
                    name="imgLink"
                    value={input.imgLink}
                    onChange={(e) => {
                      handleinputs(e);
                    }}
                  />
                </div>
                <div className="input-addtest-model">
                  <div className="inputAddtestLabel">Fasting</div>
                  <input
                    type="text"
                    name="fasting"
                    value={input.fasting}
                    onChange={(e) => {
                      handleinputs(e);
                    }}
                  />
                </div>
                <div className="input-addtest-model">
                  <div className="inputAddtestLabel">Normal Range</div>
                  <input
                    type="text"
                    name="normalRange"
                    value={input.normalRange}
                    onChange={(e) => {
                      handleinputs(e);
                    }}
                  />
                </div>
                <div className="input-addtest-model">
                  <div className="inputAddtestLabel">Abnormal Range</div>
                  <input
                    type="text"
                    name="abnormalRange"
                    value={input.abnormalRange}
                    onChange={(e) => {
                      handleinputs(e);
                    }}
                  />
                </div>
                <div className="createAddTestButton" onClick={onClickCreate}>
                  Create
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {openCreate && <Modal setopenCreate={setopenCreate} />}
    </div>
  );
};

export default Navbar;
