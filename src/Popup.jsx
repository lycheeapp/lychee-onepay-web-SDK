import React, { useState } from 'react';
import './Popup.css';
import { FaTimes, FaCheck, FaTimesCircle } from 'react-icons/fa';
import shieldCheckIcon from './assets/images/shield-checkmark.png';  // Adjust the path as needed

function Popup({ togglePopup, price, logoImage, name, onSubmit }) {
    const [code, setCode] = useState('');
    const [isValidCode, setIsValidCode] = useState(null); // Initially null, set true or false based on the response
    const [errorMessage, setErrorMessage] = useState(''); // Initially null, set true or false based on the response
    const [isPaying, setIsPaying] = useState(false);
    // True when we do not know whether the money moved, which is not the same as a refusal.
    const [isUnconfirmed, setIsUnconfirmed] = useState(false);
    const handleInputChange = (e) => {
        setCode(e.target.value);
    };

    const handleIsValidCode = () => {
        setIsValidCode(null);
    };

    const spacebetween = {
        justifyContent: 'space-between',
    };


    const center = {
        justifyContent: 'center',
    };

    const imagestyle = {
        background: 'white',
        width: '30px',
        height: '30px',
    };

    const flexStyle = {
        flex: '1', // Correctly setting the flex style
    };

    const closebuttonStyle = {
        background: '#EFF1F4',
        borderRadius: '50%',
        padding: '1%',
    };

    const successStyle = {
        color: 'green',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '25%',
    };

    const failureStyle = {
        color: 'red',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '25%',
    };

    const buttonStyle = {
        width: '100%',
        padding: '10px',
        fontSize: '16px',
        marginTop: '20px',
        borderRadius: '50px 50px 50px 50px', // Adjust the values as needed
        border: 'none', // Optional, to remove the default border
    };


    // The SDK never pays by itself: it hands the code to the page, whose server signs the request
    // and calls Lychee. Only an explicit { paid: true } is shown as a success.
    function handlePayment() {
        setIsPaying(true);
        setIsUnconfirmed(false);
        Promise.resolve()
            .then(() => onSubmit(code.trim()))
            .then(result => {
                const paid = Boolean(result) && result.paid === true;
                setErrorMessage(paid ? '' : (result && result.message) || 'The payment could not be completed.');
                setIsValidCode(paid);
            })
            .catch(error => {
                console.error('Error:', error);
                setIsUnconfirmed(true);
                setErrorMessage('We could not confirm the payment. Check with the store before trying again.');
                setIsValidCode(false);
            })
            .then(() => setIsPaying(false));
    }



    return (
        <div id="sdk-popup" className="popup-overlay">
            <div className="popup">
                {isValidCode === null ? (
                    <>
                        <div className="popup-header">
                            <div style={flexStyle}></div>
                            <h2>Pay with Lychee</h2>
                            <div style={flexStyle}></div>
                            <FaTimes className="close-icon" style={closebuttonStyle} onClick={togglePopup} />
                        </div>

                        <div className="popup-body">
                            <div className="row" style={spacebetween}>
                                <div className="left">
                                    <img src={logoImage} alt="Example logo" className="logo-icon" style={imagestyle} />
                                    <span style={{ fontWeight: 'bold' }}>{name}</span>
                                </div>
                                <div className="right">
                                    <span style={{ color: '#0E76D2', fontWeight: 'bold' }}>ILS {price}</span>
                                </div>
                            </div>

                            <div className="row" >
                                <div className="input-group">
                                    <label htmlFor="code" className='input-label'>Enter your onepay code to pay</label>
                                    <input
                                        id='code'
                                        type="text"
                                        placeholder="9EIMDB"
                                        value={code}
                                        onChange={handleInputChange}
                                        style={{ fontSize: '35px' }}
                                    />
                                    <img src='https://lycheedev.s3-accelerate.amazonaws.com/business-logos/1723063139417OnePayLogo.jpg' alt="Example logo" className="input-icon" />
                                </div>
                            </div>

                            <div className="row">
                                <button
                                    className="pay-now-btn"
                                    disabled={!code.trim() || isPaying}
                                    onClick={handlePayment}
                                >
                                    {isPaying ? 'Paying...' : 'Pay Now'}
                                </button>
                            </div>

                            <div className="row" style={center}>
                                <a href="#" className="get-code-link" style={{ borderBottom: '2px solid black', display: 'inline-block' }}>
                                    No voucher? Get a code.
                                </a>
                            </div>

                            <div className="row" style={center}>
                                <img src={shieldCheckIcon} alt="Shield Check" className="shield-icon" style={imagestyle} />

                                <span>Secured by <b>onepay</b>.</span>
                            </div>
                        </div>
                    </>
                ) : isValidCode ? (
                    <div style={{ ...successStyle, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                        <FaCheck style={{ fontSize: '50px', color: 'white', backgroundColor: 'green', borderRadius: '50%', padding: '10px' }} />
                        <h2 style={{ fontWeight: 'bold', fontSize: '24px', color: 'black' }}>Payment Success!</h2>
                        <p style={{ color: 'black' }}>
                            Your payment of <span style={{ fontWeight: 'bold', color: 'black' }}>ILS {price}</span> has been successfully done.
                        </p>
                        <button style={{ ...buttonStyle, backgroundColor: 'green', color: 'white' }} onClick={togglePopup}>Done</button>
                    </div>
                ) : (
                    <div style={failureStyle}>
                        <FaTimesCircle style={{ fontSize: '50px', color: 'white', backgroundColor: 'red', borderRadius: '50%', padding: '10px' }} />
                        <h2 style={{ fontWeight: 'bold', fontSize: '24px', color: 'black'  }}>{isUnconfirmed ? 'Payment Not Confirmed' : 'Payment Failed!'}</h2>
                        <p style={{ color: 'black', marginLeft: '12%' }}>{errorMessage}</p>
                        <button style={{ ...buttonStyle, backgroundColor: '#6c757d', color: 'white' }} onClick={handleIsValidCode}>Close</button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Popup;
