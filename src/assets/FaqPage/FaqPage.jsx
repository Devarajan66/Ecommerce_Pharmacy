import React from 'react'
import NavBar from '../HomePage/NavBar.jsx'
import Footer from '../Footer/Footer.jsx';
import './FaqPage.css';

const textProp = {
    color: '#71716e',
    textAlign: 'left',
    fontSize: '1rem',
    lineHeight: '1.5'
};

const faqBox = {
    height : '950px',
    width : '700px',
    marginLeft : '22%',
    marginTop : '50px'
};

const FaqPage = () => {
  return (
    <div>
      <NavBar />


      <div>
        <h2 style={{marginTop : '150px'}}>FAQs</h2>
        <p style={{fontWeight : '700'}}>We are here to answer all your Frequently Asked Questions</p>
      </div>

      
      <div class="accordion accordion-flush" id="accordionFlushExample" style={faqBox}>


            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed"  type="button" data-bs-toggle="collapse" data-bs-target="#q1" aria-expanded="false" aria-controls="q1">
                How do I order medicines on Apollo 24/7 using an e-prescription/physical prescription?
                </button>
                </h2>
                <div id="q1" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp} >Ordering medicines from Pharmula Pharmacy online medical store is quick and hassle-free. If you wish to purchase over-the-counter medicines or FMCG products, all you need to do is click on the ‘Buy Medicines’ section on the app/website and type the name of the product you wish to buy in the search box. Once you select the product, you can click on the ‘Add to Cart’ button and proceed to make the payment. Once your order has been confirmed, we will start prepping your order for home delivery.</div>
                </div>
            </div>

        
        
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q2" aria-expanded="false" aria-controls="q2">
                Can I order medicines without a prescription?
                </button>
                </h2>
                <div id="q2" class="accordion-collapse collapse"  >
                    <div class="accordion-body" style={textProp}>Any medicine that is marked ‘Rx’ on our platform (website, app), require a prescription without which it will not be dispensed. If you do not have a prescription but wish to purchase the ‘Rx’ marked medicines, you can click on the ‘Consult A Doctor’ tab to consult and obtain a prescription. Once you have the prescription, you can directly purchase medicines from Apollo 24/7 by clicking on the ‘Order Meds & Tests’ tab. Please note that you do not need a prescription to buy over-the-counter (OTC) medicines.</div>
                </div>
            </div>


        
        
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q3" aria-expanded="false" aria-controls="q3">
                How do I know if my prescription is valid?
                </button>
                </h2>
                <div id="q3" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>As per government regulations, any prescription that contains the details of the doctor, patient, medicine, prescription date, and doctor’s sign/stamp is valid up to 6 months from the date of issue.</div>
                </div>
            </div>

        
        
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q4" aria-expanded="false" aria-controls="q4">
                Will I get an invoice if I order medicines on Apollo 24/7?
                </button>
                </h2>
                <div id="q4" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>Besides walking into an Pharmula Pharmacy outlet and buying the medicines in person, you can purchase products from Pharmula Pharmacy on the Pharmula Pharmacy app or website. To do this, you will need to visit the app/website of Pharmula Pharmacy and click on the ‘Buy Medicines’ section.</div>
                </div>
            </div>

        
        
        
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q5" aria-expanded="false" aria-controls="q5">
                How do I cancel my medicine order?
                </button>
                </h2>
                <div id="q5" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>Yes , Pharmula pharmacy provides the fastest home delivery of medicines.</div>
                </div>
            </div>

        
        
        
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q6" aria-expanded="false" aria-controls="q6">
                When will I receive my order?
                </button>
                </h2>
                <div id="q6" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>For any update on your order such as delivery date and time, you can get in touch with our customer service at 1860-500-0101 or email us at onlinehelpdesk@apollopharmacy.org with your order details.</div>
                </div>
            </div>


            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q7" aria-expanded="false" aria-controls="q7">
                How can I pay for my order?
                </button>
                </h2>
                <div id="q7" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>You can pay for your medicine orders by any one of the given ways – Debit/Credit Card, Netbanking, Paytm Wallet, UPI, and Cash on Delivery (COD).</div>
                </div>
            </div>


            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q8" aria-expanded="false" aria-controls="q8">
                Can I reschedule my order?
                </button>
                </h2>
                <div id="q8" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>Absolutely! To reschedule your order, you can call our helpline number at 1860-500-0101.
                    </div>
                </div>
            </div>


            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q9" aria-expanded="false" aria-controls="q9">
                How do I track my order?
                </button>
                </h2>
                <div id="q9" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>To track your order, just click on ‘Buy Medicines’ followed by ‘My Orders’. Then select the order and click on ‘Track Order’. The status of your order will be shown to you.</div>
                </div>
            </div>

            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q10" aria-expanded="false" aria-controls="q10">
                Can I use prescriptions other than Apollo’s to order medicines from Apollo 24/7?
                </button>
                </h2>
                <div id="q10" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>Definitely! You can use the ‘Upload Prescription’ option to upload prescriptions from other service providers other than Apollo 24/7 and purchase medicines</div>
                </div>
            </div>

            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q11" aria-expanded="false" aria-controls="q11">
                How do I download my e-prescription?
                </button>
                </h2>
                <div id="q11" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>To download your e-prescription generated during an online consultation, use the download button denoted by the symbol (↓).
                    </div>
                </div>
            </div>

            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q12" aria-expanded="false" aria-controls="q12">
                Why was my prescription rejected?
                </button>
                </h2>
                <div id="q12" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>Any medicine that is marked ‘Rx’ on our platform (website, app), require a prescription without which it will not be dispensed. If you do not have a prescription but wish to purchase the ‘Rx’ marked medicines, you can click on the ‘Consult A Doctor’ tab to consult and obtain a prescription. Once you have the prescription, you can directly purchase medicines from Pharmula 24/7 by clicking on the ‘Order Meds & Tests’ tab. Please note that you do not need a prescription to buy over-the-counter (OTC) medicines.</div>
                </div>
            </div>

            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q13" aria-expanded="false" aria-controls="q13">
                The medicines I received from Apollo 24/7 are damaged. What do I do now?
                </button>
                </h2>
                <div id="q13" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>Don’t worry! Just get in touch with us at onlinehelpdesk@apollopharmacy.org with the images of the damaged products and we will ensure that you receive a replacement or a refund for the same.</div>
                </div>
            </div>

            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q14" aria-expanded="false" aria-controls="q14">
                Whom should I contact if I have any payment related issues?
                </button>
                </h2>
                <div id="q14" class="accordion-collapse collapse" >
                    <div class="accordion-body" style={textProp}>You can email us at onlinehelpdesk@apollopharmacy.org for any issues you face with the payment. </div>
                </div>
            </div>

            

    

        </div>
        <Footer/>



    </div>
  )
}

export default FaqPage;
