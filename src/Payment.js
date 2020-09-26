import React, { Component } from 'react';
import HeaderComponent from './components/Header';
import FooterComponent from './components/Footer';
import PageBanner from './components/PageBanner';
import './Payment.css';
class PaymentComponent extends Component {
    state = {
		isLaftPanActive: false,
		}
    render() {
        const isOn = this.state.isLaftPanActive;
        return (
            <div className="pageWrapper">
                <HeaderComponent />
                <PageBanner />
                <div className="menu-box">
		<div className="container">
			<div className="row">
				<div className="col-lg-12">
					<div className="heading-title text-center">
						<h2>Special Menu</h2>
						<p>Lorem Ipsum is simply dummy text of the printing and typesetting</p>
					</div>
				</div>
			</div>

            <div className="row inner-menu-box paymentpage">
            <div className="col-md-3 leftpanel">
            <div className={isOn ? "sidebarInner show" : "sidebarInner hide"}>
					<h5>Wallets</h5>
					<p className="mb-0"><label><input type="checkbox" /> Amazon</label></p>
					<p className="mb-0"><label><input type="checkbox" /> Paytm</label></p>
					<h5>UPI</h5>
					<p className="mb-0"><label><input type="checkbox" /> Google Pay</label></p>
					<p className="mb-0"><label><input type="checkbox" /> Tez</label></p>
					<h5>Pay by Card</h5>
					<p className="mb-0"><label><input type="checkbox" /> Credit Card</label></p>
					<p className="mb-0"><label><input type="checkbox" /> Debit Card</label></p>
				</div>
                <div className={isOn ? "left" : "right"} onClick={() => this.setState({isLaftPanActive: !isOn})}></div>
			
				</div>
                <div className="col-md-9">
					<div className="row">
						<div className="bootcards-list col-sm-12">
							<div className="totalPrice">Total Price Rs. 470</div>
						  <div className="panel panel-default">
						  
							<div className="list-group">
							  <div className="list-group-item">
								<div className="row">
								  <div className="col-sm-9">
									<h4 className="list-group-item-heading mb-0">Special Drinks 1</h4>
									<p className="list-group-item-text mb-0">Qty: 1, Rs. 70</p>
								  </div>
							  
								</div>
							  </div>
							  <div className="list-group-item">
								<div className="row">
								  <div className="col-sm-9">
									  <h4 className="list-group-item-heading mb-0">Special Lunch 1</h4>
									  <p className="list-group-item-text mb-0">Qty: 1, Rs. 150</p>
									</div>
								  
								</div>
							  </div>
							  <div className="list-group-item" >
								<div className="row">
								  <div className="col-sm-9">
									  <h4 className="list-group-item-heading mb-0">Special Dinner 3</h4>
									  <p className="list-group-item-text mb-0">Qty: 1, Rs. 250</p>
									</div>
								   
								</div>
							  </div>
							</div>
						  </div>
						  <div className="totalPrice">Total Price Rs. 470</div>
						  <div className="btncontainer mt-2"><button className="btn btn-secondary btn-sm">Pay</button></div>
						</div>
					  
					  </div>
				</div>

            </div>
			
				
		</div>
	</div>
                <FooterComponent />
            </div>
        );
    }
}

export default PaymentComponent;