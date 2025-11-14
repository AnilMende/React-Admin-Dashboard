import React from 'react';
import "./widget.scss";
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ShoppingCartCheckoutOutlinedIcon from '@mui/icons-material/ShoppingCartCheckoutOutlined';
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
const Widget = ({ type }) => {

    let data;

    const amount = 200;
    const diff = 20;

    switch (type) {
        case "user":
            data = {
                title: "USERS",
                isMoney: false,
                link: "See all users",
                icon: (
                <PersonOutlineIcon 
                className='icon' 
                style={{
                    color : "crimson",
                    backgroundColor : "rgba(255,0,0,0.2)",
                }}
                 />)
            };
            break;
        case "order":
            data = {
                title : "ORDERS",
                isMoney:false,
                link:"View all orders",
                icon:(
                <ShoppingCartCheckoutOutlinedIcon 
                className='icon'
                style={{
                    color : "goldenrod",
                    backgroundColor : "rgba(198, 148, 22, 0.2)",
                }}
                />)
            };
            break;
        case "earning":
            data = {
                title : "EARNINGS",
                isMoney : true,
                link : "Vew net earnings",
                icon : (
                <MonetizationOnOutlinedIcon 
                className='icon'
                style={{
                    color:"green",
                    backgroundColor : "rgba(6, 148, 6, 0.2)"
                }}
                /> )
            };
            break;
        case "balance":
            data = {
                title : "BALANCE",
                isMoney : true,
                link : "See Details",
                icon: (
                <AccountBalanceWalletOutlinedIcon 
                className='icon'
                style={{
                    color:"purple",
                    backgroundColor : "rgba(128,0,128,0.2)"
                }}
                />)
            };
            break;

        default:
            break;
    }
    return (
        <div className="widget">
            <div className="left">
                <span className="title">{data.title}</span>
                <span className="counter">{data.isMoney && "$"} {amount}</span>
                <span className="link">{data.link}</span>
            </div>
            <div className="right">
                <div className="percentage positive">
                    <KeyboardArrowUpIcon />
                    {diff}
                </div>
                {/* <PersonOutlineIcon className='icon' /> */}
                {data.icon}
            </div>
        </div>
    )
}
export default Widget;