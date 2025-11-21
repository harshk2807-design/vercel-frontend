import React, { useEffect, useState } from "react";
import homepic from "../../assets/homepic.jpg";
import "./homeScreen.css";
// import data from "./data.json";
import Footer from "../../CommonComponents/Footer/footer";
import Modal from "../../CommonComponents/Modal/modal";
import axios from "axios";
const HomeScreen = () => {
  const [listofTest, setlistofTest] = useState([]);
  const [activeIndexNav, setactiveIndexNav] = useState(0);
  const [selectedDetailTest, setselectedDetailTest] = useState(null);
  const [clickAddTest, setclickAddTest] = useState(false);
  // console.log(listofTest);
  useEffect(() => {
    fetchDataonLoading();
  }, []);

  const fetchDataonLoading = async () => {
    await axios
      .get("http://localhost:8000/test/get")
      .then((response) => {
        const data = response.data.data;
        setlistofTest(data);
        setselectedDetailTest(data[0]);
        // window.location.reload();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  console.log(selectedDetailTest);

  const handleClickNavLink = (index) => {
    setactiveIndexNav(index);
    setselectedDetailTest(listofTest[index]);
  };
  const handleClosepopup = (val) => {
    setclickAddTest(val);
    window.location.reload();
  };
  return (
    <div>
      <div className="introHomeScreen">
        <div className="imgHomeScreen">
          <div className="imgdiv">
            <img src={homepic} className="LabLogoHomeScreen" alt="homepic" />
          </div>
          <div className="introPart">
            <div className="tilemini">Enterprise Limited</div>
            <div className="titleMajor">Pathology Management System</div>
            <div className="description">
              Laboratory functions and tasks in Pythology software aim to
              streamline and optimize the day-to-day operations of scientific
              labs. These features include the management of experimental
              workflows, tracking sample data, and organizing lab equipment and
              supplies. The software facilitates task assignment and progress
              monitoring, allowing researchers to set deadlines.
            </div>
            <div className="topBtnDiv">
              <div className="btn-div" onClick={() => setclickAddTest(true)}>
                Create
              </div>
              <div className="btn-div">
                <a href="#contact">Contact</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="testHomeScreen">
        <div className="lestParttest">
          <div className="totalTest">{listofTest?.length} Test available</div>
          <div className="testNamediv">
            {listofTest?.map((item, index) => {
              return (
                <div
                  onClick={() => {
                    handleClickNavLink(index);
                  }}
                  className={`testNametitle ${
                    activeIndexNav === index ? "activeNavLink" : null
                  }`}
                >
                  {item.name}
                </div>
              );
            })}
          </div>
        </div>
        <div className="rightParttest">
          <div className="topRightpart">{selectedDetailTest?.name}</div>
          <div className="bottomRightPart">
            <div className="topBottomRightPart">
              {selectedDetailTest?.description}
            </div>
            <div className="bottomBottomRightPart">
              <div className="firsthalfBottom">
                <div className="detailsBlock">
                  {"Fasting"}:{" "}
                  <span className="spanclrChange">
                    {selectedDetailTest?.fasting}
                  </span>{" "}
                </div>

                <div className="detailsBlock">
                  {"Abnormal Range"}:{" "}
                  <span className="spanclrChange">
                    {selectedDetailTest?.abnormalRange}
                  </span>{" "}
                </div>

                <div className="detailsBlock">
                  {"Normal Range"}:{" "}
                  <span className="spanclrChange">
                    {selectedDetailTest?.normalRange}
                  </span>{" "}
                </div>

                <div className="detailsBlock">
                  {"Price"}:{" "}
                  <span className="spanclrChange">
                    {selectedDetailTest?.price}
                  </span>{" "}
                </div>
              </div>
              <div className="secondhalfBottom">
                <img
                  src={selectedDetailTest?.imgLink}
                  alt="homepic"
                  className="secondhalfPic"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="contactHomeScreen">
        <div className="contactFormtitle" id="contact">
          Contact Form
        </div>
        <div className="contactform">
          <div className="inputfields">
            <input
              type="email"
              className="inputFieldBox"
              placeholder="Enter Your Email Id"
            />
            <input
              type="text"
              className="inputFieldBox"
              placeholder="Enter Your Name"
            />
            <input
              type="number"
              className="inputFieldBox"
              placeholder="Enter Your Mobile Number"
            />

            <textarea
              type="textbox"
              className="TextAreaMsg"
              placeholder="Enter Your message here...."
              rows={10}
            />
          </div>
          <div className="sendEmailButton">Send</div>
        </div>
      </div>
      <Footer />
      {clickAddTest && <Modal setopenCreate={handleClosepopup} />}
    </div>
  );
};

export default HomeScreen;
