import React from 'react';

import {Container, Row, Col} from "react-bootstrap";

import {AiOutlineSafety} from "react-icons/ai";
import {HiOutlineStatusOnline} from "react-icons/hi";
import {BiSolidOffer} from "react-icons/bi";


const FeaturesSection = () => {
    return (
    <div id="features-section">
        <Container className="py-5">
            <Row>
                <Col>
                  <h1 className="quinary-color fs-1 p-0 mb-4">WHY CHOOSE US</h1>
                </Col>
            </Row>
            <Row>
              <Col xs={4}>
                <AiOutlineSafety size="2.5em" color="#f0f2f5"/>
                <h4 className="quinary-color fs-5 py-1">Safety &amp; Security</h4>
                <p className="quinary-color fs-6 m-0 pb-2">Your safety is our priority. All our vehicles undergo regular maintenance and safety checks to ensure a secure driving experience.</p>
              </Col>
              <Col xs={4}>
                <HiOutlineStatusOnline size="2.5em" color="#f0f2f5"/>
                <h4 className="quinary-color fs-5 py-1">Online Booking</h4>
                <p className="quinary-color fs-6 m-0 pb-2">Book your car instantly through our easy-to-use online platform. Simple, fast, and available 24/7 for your convenience.</p>
              </Col>
              <Col xs={4}>
                <BiSolidOffer size="2.5em" color="#f0f2f5"/>
                <h4 className="quinary-color fs-5 py-1">Best Offers</h4>
                <p className="quinary-color fs-6 m-0 pb-2">Enjoy competitive rates and special discounts on long-term rentals. Quality service at affordable prices you can trust.</p>
              </Col>
            </Row>
        </Container>
    </div> 
    );
};
export default FeaturesSection;